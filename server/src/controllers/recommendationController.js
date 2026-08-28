const { analyze } = require('../services/recommendationService');
const { generateExplanation } = require('../services/aiService');
const CropAnalysis = require('../models/CropAnalysis');
const Recommendation = require('../models/Recommendation');

const analyzeAndRecommend = async (req, res) => {
  try {
    const { crop, quantity, location, quality, harvestDate, storageAvailability } = req.body;

    if (!crop || !quantity || !location || !quality || !storageAvailability) {
      return res.status(400).json({ message: 'Missing required fields.' });
    }

    // Run deterministic recommendation engine
    const result = analyze({ crop, quantity: parseFloat(quantity), location, quality, harvestDate, storageAvailability });

    // Generate AI explanation (async, non-blocking on failure)
    let aiExplanation = '';
    try {
      aiExplanation = await generateExplanation(result.aiContext);
    } catch {
      aiExplanation = '';
    }

    result.aiExplanation = aiExplanation;

    // Persist to MongoDB if available
    try {
      const recDoc = await Recommendation.create({
        action: result.action,
        waitDays: result.waitDays,
        currentPrice: result.currentPrice,
        predictedPriceMin: result.predictedPriceMin,
        predictedPriceMax: result.predictedPriceMax,
        bestMarket: result.bestMarket,
        transportCostPerKg: result.transportCostPerKg,
        expectedRealization: result.expectedRealization,
        confidence: result.confidence,
        demand: result.demand,
        weatherRisk: result.weatherRisk,
        estimatedProfit: result.estimatedProfit,
        reasons: result.reasons,
        aiExplanation,
      });

      await CropAnalysis.create({
        user: req.user?.id || null,
        crop,
        quantity: parseFloat(quantity),
        location,
        quality,
        harvestDate: harvestDate ? new Date(harvestDate) : undefined,
        storageAvailability,
        recommendation: recDoc._id,
      });
    } catch (dbErr) {
      // DB unavailable — still return result
      console.warn('DB write skipped:', dbErr.message);
    }

    return res.json(result);
  } catch (err) {
    console.error('Recommendation error:', err.message);
    return res.status(500).json({ message: err.message || 'Analysis failed.' });
  }
};

module.exports = { analyzeAndRecommend };
