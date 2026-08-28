const mongoose = require('mongoose');

// Disable buffering upfront — if DB is unavailable, operations fail fast
mongoose.set('bufferCommands', false);

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmpulse';
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
    });
    console.log('✅ MongoDB connected:', uri);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('   Server will continue without database persistence.');
    // Disable buffering globally so DB calls fail fast instead of hanging
    mongoose.set('bufferCommands', false);
  }
};

module.exports = connectDB;
