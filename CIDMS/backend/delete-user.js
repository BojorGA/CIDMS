const mongoose = require('mongoose');
require('dotenv').config();

async function deleteUser() {
  try {
    await mongoose.connect('mongodb://localhost:27017/crm_db');
    console.log('✅ Connected to MongoDB');
    
    const db = mongoose.connection.db;
    const collection = db.collection('users');
    
    const result = await collection.deleteOne({ email: 'bojorgaroma@gmail.com' });
    console.log(`🗑️ Deleted ${result.deletedCount} user(s)`);
    
    await mongoose.disconnect();
    console.log('👋 Done');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

deleteUser();