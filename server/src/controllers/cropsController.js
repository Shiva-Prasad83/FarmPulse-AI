const cropsData = require('../data/crops');
const buyers = require('../data/buyers');

const getCrops = (req, res) => {
  res.json({ crops: cropsData });
};

const getBuyers = (req, res) => {
  const { crop, quantity, quality } = req.query;
  const qty = quantity ? parseFloat(quantity) : null;

  // Step 1: filter by crop (required)
  let filtered = crop ? buyers.filter((b) => b.crops.includes(crop)) : buyers;

  // Step 2: filter by quality if provided
  let byQuality = quality
    ? filtered.filter((b) => b.qualityRequired.includes(quality))
    : filtered;

  // If quality filter leaves nothing, fall back to all crop-matched buyers
  if (byQuality.length === 0) byQuality = filtered;

  // Step 3: soft quantity filter — prefer buyers whose range fits,
  // but always include at least the top 3 regardless of quantity match
  let byQty = [];
  if (qty) {
    byQty = byQuality.filter((b) => qty >= b.minQuantityKg && qty <= b.maxQuantityKg);
  }

  // Fallback: if quantity filter leaves fewer than 2 results, include all quality-matched buyers
  const candidates = byQty.length >= 2 ? byQty : byQuality;

  // Step 4: score — higher offered price + proximity + verified bonus + rating
  const scored = candidates.map((b) => {
    const offeredPrice = crop ? (b.offeredPricePerKg[crop] || 0) : 0;
    const distancePenalty = b.distanceKm / 100;
    const verifiedBonus = b.verified ? 1.5 : 0;
    const score = offeredPrice - distancePenalty + verifiedBonus + b.rating * 0.3;
    return { ...b, offeredPrice, score };
  });

  scored.sort((a, b) => b.score - a.score);

  res.json({ buyers: scored });
};

module.exports = { getCrops, getBuyers };
