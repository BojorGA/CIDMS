const mongoose = require('mongoose');

async function resetDB() {
  try {
    await mongoose.connect('mongodb://localhost:27017/crm_db');
    const db = mongoose.connection.db;
    
    const collections = await db.listCollections().toArray();
    for (const coll of collections) {
      await db.collection(coll.name).drop();
      console.log(`✅ Dropped ${coll.name}`);
    }
    
    console.log('✅ Database reset complete');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

resetDB();