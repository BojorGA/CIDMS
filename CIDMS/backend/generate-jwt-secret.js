// backend/jwt-generator-interactive.js
const crypto = require('crypto');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function generateSecret(length = 64) {
    return crypto.randomBytes(length).toString('hex');
}

function generateBase64Secret(length = 32) {
    return crypto.randomBytes(length).toString('base64');
}

function generateCustomSecret(includeSpecial = false) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const special = '!@#$%^&*()_+-=';
    let available = chars;
    
    if (includeSpecial) {
        available += special;
    }
    
    let result = '';
    const bytes = crypto.randomBytes(64);
    for (let i = 0; i < bytes.length; i++) {
        result += available[bytes[i] % available.length];
    }
    return result;
}

console.log('🔐 JWT Secret Generator');
console.log('='.repeat(50));
console.log('1. Generate Hex Secret (64 bytes)');
console.log('2. Generate Base64 Secret (32 bytes)');
console.log('3. Generate Custom Secret (with special characters)');
console.log('4. Generate Custom Secret (alphanumeric only)');
console.log('5. Exit');

rl.question('\nSelect an option (1-5): ', (option) => {
    let secret = '';
    
    switch(option) {
        case '1':
            secret = generateSecret(64);
            console.log('\n✅ Hex Secret (128 characters):');
            break;
        case '2':
            secret = generateBase64Secret(32);
            console.log('\n✅ Base64 Secret (44 characters):');
            break;
        case '3':
            secret = generateCustomSecret(true);
            console.log('\n✅ Custom Secret with special chars:');
            break;
        case '4':
            secret = generateCustomSecret(false);
            console.log('\n✅ Custom Secret (alphanumeric only):');
            break;
        case '5':
            console.log('👋 Goodbye!');
            rl.close();
            return;
        default:
            console.log('❌ Invalid option');
            rl.close();
            return;
    }
    
    console.log(secret);
    console.log('\n📝 Add this to your .env file:');
    console.log(`JWT_SECRET=${secret}`);
    
    // Save to .env file
    const fs = require('fs');
    const path = require('path');
    const envPath = path.join(__dirname, '.env');
    
    if (fs.existsSync(envPath)) {
        let content = fs.readFileSync(envPath, 'utf8');
        if (content.includes('JWT_SECRET=')) {
            const lines = content.split('\n');
            const updated = lines.map(line => 
                line.startsWith('JWT_SECRET=') ? `JWT_SECRET=${secret}` : line
            );
            fs.writeFileSync(envPath, updated.join('\n'));
        } else {
            fs.appendFileSync(envPath, `\nJWT_SECRET=${secret}\n`);
        }
    } else {
        fs.writeFileSync(envPath, `JWT_SECRET=${secret}\n`);
    }
    
    console.log('\n✅ Secret saved to .env file!');
    rl.close();
});