// Run this to check MongoDB data: node check-db.js
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/legal_generator')
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    
    const User = mongoose.model('User', new mongoose.Schema({
      name: String,
      email: String,
      password: String,
      role: String,
      isBlocked: Boolean,
      createdAt: Date
    }));

    const users = await User.find({}).select('-password');
    console.log('\n📊 Total users:', users.length);
    console.log('\n👥 All users:');
    users.forEach((user, i) => {
      console.log(`\n${i + 1}. Name: ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Created: ${user.createdAt}`);
    });

    await mongoose.connection.close();
    console.log('\n✅ Connection closed');
  })
  .catch(err => console.error('❌ Error:', err));
