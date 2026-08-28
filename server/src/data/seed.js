/**
 * Seed script — populates MongoDB with demo data.
 * Run: npm run seed (from project root)
 */
require('dotenv').config({ path: require('path').resolve(__dirname, '../../../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const CropAnalysis = require('../models/CropAnalysis');
const Recommendation = require('../models/Recommendation');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/farmpulse';

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing
    await Promise.all([
      User.deleteMany({}),
      CropAnalysis.deleteMany({}),
      Recommendation.deleteMany({}),
    ]);
    console.log('🧹 Cleared existing data');

    // Demo user
    const user = await User.create({
      name: 'Ravi Kumar',
      email: 'ravi@farmpulse.demo',
      password: 'demo1234',
      location: 'Hyderabad',
    });
    console.log(`👤 Created demo user: ${user.email}`);

    // Demo recommendation
    const rec = await Recommendation.create({
      action: 'WAIT',
      waitDays: 3,
      currentPrice: 27,
      predictedPriceMin: 28,
      predictedPriceMax: 31,
      bestMarket: 'Hyderabad',
      transportCostPerKg: 3.2,
      expectedRealization: 27.8,
      confidence: 84,
      demand: 'High',
      weatherRisk: 'Medium',
      estimatedProfit: 92960,
      reasons: [
        { factor: 'Price Trend', description: 'Prices are on an upward trend.', icon: '📈' },
        { factor: 'Market Demand', description: 'Demand in Hyderabad is currently high.', icon: '📦' },
        { factor: 'Weather', description: 'Some rainfall expected, may boost supply scarcity.', icon: '🌦' },
        { factor: 'Storage', description: 'Short-term storage makes waiting feasible.', icon: '🏪' },
        { factor: 'Transport', description: 'Hyderabad offers competitive transport costs.', icon: '🚚' },
      ],
      aiExplanation: 'Demo: Wait 3 days — price trend is upward and storage is available.',
    });

    // Demo crop analysis
    await CropAnalysis.create({
      user: user._id,
      crop: 'Tomato',
      quantity: 4200,
      location: 'Hyderabad',
      quality: 'Grade A',
      harvestDate: new Date(Date.now() + 86400000),
      storageAvailability: '1-3 days',
      recommendation: rec._id,
    });

    console.log('🌾 Created demo crop analysis (Tomato, 4200 kg, Hyderabad)');
    console.log('\n✅ Seed complete!');
    console.log('   Demo login → email: ravi@farmpulse.demo  password: demo1234');
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

seed();
