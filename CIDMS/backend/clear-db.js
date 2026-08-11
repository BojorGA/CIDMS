// backend/clear-db.js
const mongoose = require('mongoose');
require('dotenv').config();

async function clearDB() {
  try {
    await mongoose.connect('mongodb://localhost:27017/crm_db');
    console.log('✅ Connected to MongoDB');
    
    const db = mongoose.connection.db;
    
    // Drop users collection
    const collections = await db.listCollections({ name: 'users' }).toArray();
    if (collections.length > 0) {
      await db.collection('users').drop();
      console.log('✅ Users collection dropped');
    }
    
    await mongoose.disconnect();
    console.log('✅ Database cleared successfully');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
  process.exit(0);
}

clearDB();