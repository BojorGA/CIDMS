const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function createUserManual() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/crm_db');
    console.log('✅ Connected to MongoDB');

    const db = mongoose.connection.db;
    const collection = db.collection('users');

    // Delete existing user
    await collection.deleteOne({ email: 'bojorgaroma@gmail.com' });
    console.log('🗑️ Deleted existing user');

    // Hash password manually
    console.log('🔐 Hashing password manually...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('12345678', salt);
    console.log('✅ Password hashed:', hashedPassword.substring(0, 30) + '...');

    // Create user with hashed password
    const user = {
      username: 'bojor',
      email: 'bojorgaroma@gmail.com',
      password: hashedPassword,  // Use the hashed password
      fullName: 'Bojor Garoma',
      role: 'admin',
      department: 'IT',
      createdAt: new Date(),
      updatedAt: new Date()
    };

    await collection.insertOne(user);
    console.log('✅ User created with hashed password');

    // Verify
    const savedUser = await collection.findOne({ email: 'bojorgaroma@gmail.com' });
    console.log('📝 Stored password (first 20 chars):', savedUser.password.substring(0, 20) + '...');
    console.log('📝 Is password hashed?', savedUser.password.startsWith('$2a$') ? '✅ Yes!' : '❌ No!');

    // Test the password
    const isMatch = await bcrypt.compare('12345678', savedUser.password);
    console.log('🔐 Password test:', isMatch ? '✅ Works!' : '❌ Failed!');

    await mongoose.disconnect();
    console.log('👋 Done');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

createUserManual();