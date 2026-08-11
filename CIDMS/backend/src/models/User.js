const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'crm', 'director', 'chief'],
    default: 'crm'
  },
  fullName: {
    type: String,
    required: true
  },
  department: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// FIXED: Pre-save hook without 'next' parameter
userSchema.pre('save', async function() {
  const user = this;
  
  console.log('🔐 Pre-save hook triggered');
  console.log('📝 Is password modified?', user.isModified('password'));
  
  // Only hash if password is modified
  if (!user.isModified('password')) {
    console.log('ℹ️ Password not modified, skipping hash');
    return;
  }
  
  console.log('🔐 Hashing password for:', user.username);
  console.log('📝 Original password:', user.password);
  
  try {
    // Generate salt and hash using async/await
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(user.password, salt);
    
    user.password = hash;
    console.log('✅ Password hashed successfully');
    console.log('🔑 New hash:', hash.substring(0, 30) + '...');
  } catch (error) {
    console.error('❌ Hash error:', error);
    throw error; // Throw error to stop save operation
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  console.log('🔐 Comparing passwords...');
  console.log('📝 Candidate:', candidatePassword);
  console.log('🔑 Stored hash (first 20 chars):', this.password.substring(0, 20) + '...');
  
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);