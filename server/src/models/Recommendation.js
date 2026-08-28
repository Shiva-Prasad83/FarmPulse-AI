const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  action: { type: String, enum: ['SELL NOW', 'WAIT', 'STORE', 'FIND BETTER BUYER'], required: true },
  waitDays: { type: Number, default: 0 },
  currentPrice: { type: Number },
  predictedPriceMin: { type: Number },
  predictedPriceMax: { type: Number },
  bestMarket: { type: String },
  transportCostPerKg: { type: Number },
  expectedRealization: { type: Number },
  confidence: { type: Number },
  demand: { type: String },
  weatherRisk: { type: String },
  estimatedProfit: { type: Number },
  reasons: [{ factor: String, description: String, icon: String }],
  aiExplanation: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Recommendation', recommendationSchema);
