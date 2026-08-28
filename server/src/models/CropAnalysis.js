const mongoose = require('mongoose');

const cropAnalysisSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  crop: { type: String, required: true },
  quantity: { type: Number, required: true },
  location: { type: String, required: true },
  quality: { type: String, required: true },
  harvestDate: { type: Date },
  storageAvailability: { type: String, required: true },
  recommendation: { type: mongoose.Schema.Types.ObjectId, ref: 'Recommendation' },
}, { timestamps: true });

module.exports = mongoose.model('CropAnalysis', cropAnalysisSchema);
