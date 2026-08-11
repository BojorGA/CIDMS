const mongoose = require('mongoose');
require('dotenv').config();

// Import User model
const User = require('./src/models/User');

async function createUser() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect('mongodb://localhost:27017/crm_db');
    console.log('✅ Connected to MongoDB');

    // Delete existing user
    await User.deleteOne({ email: 'bojorgaroma@gmail.com' });
    console.log('🗑️ Deleted existing user');

    // Create new user
    const user = new User({
      username: 'bojor',
      email: 'bojorgaroma@gmail.com',
      password: '12345678',
      fullName: 'Bojor Garoma',
      role: 'admin',
      department: 'IT'
    });

    console.log('💾 Saving user to database...');
    await user.save();
    console.log('✅ User created successfully');

    // Verify
    const savedUser = await User.findOne({ email: 'bojorgaroma@gmail.com' });
    console.log('📝 Stored password (first 20 chars):', savedUser.password.substring(0, 20) + '...');
    console.log('📝 Is password hashed?', savedUser.password.startsWith('$2a$') || savedUser.password.startsWith('$2b$') ? '✅ Yes!' : '❌ No!');

    // Test password comparison
    const isMatch = await savedUser.comparePassword('12345678');
    console.log('🔐 Password test:', isMatch ? '✅ Works!' : '❌ Failed!');

    await mongoose.disconnect();
    console.log('👋 Done');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

createUser();