const markets = require('../data/markets');
const cropsData = require('../data/crops');
const { getWeatherForLocation } = require('../data/weather');
const { getHistoricalPrices } = require('../data/historicalPrices');

const STORAGE_DAYS_MAP = {
  'No storage': 0,
  '1-3 days': 2,
  '4-7 days': 5,
  'More than 7 days': 10,
};

const QUALITY_MULTIPLIER = {
  Premium: 1.08,
  'Grade A': 1.0,
  'Grade B': 0.92,
  Standard: 0.84,
};

/**
 * Build market comparison for a given crop from the farmer's location.
 * Returns markets sorted by net realization descending.
 */
const buildMarketComparison = (crop, quantity, quality, farmerLocation) => {
  const qualityMult = QUALITY_MULTIPLIER[quality] || 1.0;

  return markets
    .map((m) => {
      const cropInfo = m.prices[crop];
      if (!cropInfo) return null;

      const rawPrice = cropInfo.current * qualityMult;
      const netRealization = Math.round((rawPrice - m.transportCostPerKg) * 10) / 10;
      const totalRevenue = Math.round(netRealization * quantity);

      return {
        name: m.name,
        state: m.state,
        currentPrice: Math.round(rawPrice * 10) / 10,
        rawPrice: cropInfo.current,
        demand: cropInfo.demand,
        trend: cropInfo.trend,
        transportCostPerKg: m.transportCostPerKg,
        distanceKm: m.distanceKm,
        netRealization,
        totalRevenue,
        marketType: m.marketType,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.netRealization - a.netRealization);
};

/**
 * Predict price range based on trend and historical data.
 */
const predictPrice = (currentPrice, trend, storageDays) => {
  const trendMultipliers = {
    rising: 1.06 + storageDays * 0.008,
    stable: 1.01,
    falling: 0.95 - storageDays * 0.005,
  };

  const mult = trendMultipliers[trend] || 1.0;
  const predicted = currentPrice * mult;
  const min = Math.round((predicted - 1.5) * 10) / 10;
  const max = Math.round((predicted + 1.5) * 10) / 10;
  return { min, max, mid: Math.round(predicted * 10) / 10 };
};

/**
 * Core deterministic recommendation logic.
 */
const determineAction = ({
  currentPrice,
  predictedPrice,
  storageAvailability,
  weatherRisk,
  demand,
  trend,
  storageCostPerKgPerDay,
  storageDays,
  transportCostDiff,
}) => {
  const priceUplift = predictedPrice.mid - currentPrice;
  const storageCost = storageCostPerKgPerDay * storageDays;
  const netBenefit = priceUplift - storageCost;

  // SELL NOW conditions
  if (
    storageAvailability === 'No storage' ||
    weatherRisk === 'High' ||
    trend === 'falling' ||
    (currentPrice >= predictedPrice.mid && demand === 'High')
  ) {
    return {
      action: 'SELL NOW',
      waitDays: 0,
      confidence: weatherRisk === 'High' ? 88 : 82,
    };
  }

  // FIND BETTER BUYER — when another market gives >₹2/kg better net realization
  if (transportCostDiff < -2) {
    return {
      action: 'FIND BETTER BUYER',
      waitDays: 0,
      confidence: 79,
    };
  }

  // STORE — when predicted uplift is significantly above storage cost and storage > 7 days
  if (
    netBenefit > 3 &&
    (storageAvailability === 'More than 7 days') &&
    weatherRisk !== 'High'
  ) {
    return {
      action: 'STORE',
      waitDays: Math.min(storageDays, 7),
      confidence: 77,
    };
  }

  // WAIT — default when prices are rising, storage is short-term, weather is manageable
  if (
    trend === 'rising' &&
    storageAvailability !== 'No storage' &&
    weatherRisk !== 'High'
  ) {
    const waitDays = storageAvailability === '1-3 days' ? 3 : storageDays;
    return {
      action: 'WAIT',
      waitDays,
      confidence: demand === 'High' ? 84 : 76,
    };
  }

  return { action: 'SELL NOW', waitDays: 0, confidence: 75 };
};

/**
 * Build reasons array based on inputs and action.
 */
const buildReasons = ({ action, trend, demand, weatherRisk, storageAvailability, netBenefit, bestMarket }) => {
  const reasons = [];

  if (trend === 'rising') {
    reasons.push({
      factor: 'Price Trend',
      description: `Prices are on an upward trend — expected to rise over the next few days.`,
      icon: '📈',
    });
  } else if (trend === 'falling') {
    reasons.push({
      factor: 'Price Trend',
      description: `Prices are falling. Selling now avoids further value loss.`,
      icon: '📉',
    });
  } else {
    reasons.push({
      factor: 'Price Trend',
      description: `Prices are relatively stable in the current market.`,
      icon: '📊',
    });
  }

  reasons.push({
    factor: 'Market Demand',
    description: `Demand in ${bestMarket} is currently ${demand.toLowerCase()}, which ${demand === 'High' ? 'supports better price realization.' : 'may limit price negotiation.'}`,
    icon: '📦',
  });

  reasons.push({
    factor: 'Weather',
    description:
      weatherRisk === 'High'
        ? 'Significant rainfall is expected — delaying transport increases spoilage risk.'
        : weatherRisk === 'Medium'
          ? 'Some rainfall is expected soon, which may temporarily boost supply scarcity and prices.'
          : 'Weather conditions are clear and favorable for transport.',
    icon: '🌦',
  });

  if (storageAvailability !== 'No storage') {
    reasons.push({
      factor: 'Storage',
      description:
        netBenefit > 0
          ? `Your available storage makes waiting feasible — the expected price increase outweighs storage costs.`
          : `Storage is available, but expected price change does not significantly cover storage costs.`,
      icon: '🏪',
    });
  } else {
    reasons.push({
      factor: 'Storage',
      description: 'No storage available — immediate sale avoids spoilage losses.',
      icon: '🏪',
    });
  }

  reasons.push({
    factor: 'Transport',
    description: `${bestMarket} offers a competitive transport rate, making it the most favorable net realization point.`,
    icon: '🚚',
  });

  return reasons;
};

/**
 * Main analyze function — entry point for the recommendation controller.
 */
const analyze = (input) => {
  const { crop, quantity, location, quality, harvestDate, storageAvailability } = input;

  // Find crop config
  const cropConfig = cropsData.find((c) => c.name === crop);
  if (!cropConfig) throw new Error(`Crop "${crop}" not found in dataset.`);

  // Build market comparison
  const comparison = buildMarketComparison(crop, quantity, quality, location);
  if (!comparison.length) throw new Error(`No market data found for crop "${crop}".`);

  const bestMarketData = comparison[0];

  // Use the farmer's local market as the "current" reference price
  const localMarketEntry = markets.find((m) => m.name === location);
  const qualityMult = QUALITY_MULTIPLIER[quality] || 1.0;
  const localRawPrice = localMarketEntry?.prices[crop]?.current || bestMarketData.rawPrice;
  const currentPrice = Math.round(localRawPrice * qualityMult * 10) / 10;

  // Prefer the trend from the farmer's own location market; fall back to best market trend
  const trend =
    (localMarketEntry?.prices[crop]?.trend) ||
    markets.find((m) => m.name === bestMarketData.name)?.prices[crop]?.trend ||
    'stable';

  // Weather
  const weather = getWeatherForLocation(location);
  const weatherRisk = weather.risk;

  // Storage days
  const storageDays = STORAGE_DAYS_MAP[storageAvailability] || 0;

  // Predicted price
  const predictedPrice = predictPrice(currentPrice, trend, storageDays);

  // Storage cost
  const storageCost = cropConfig.storageCostPerKgPerDay * storageDays;
  const netBenefit = predictedPrice.mid - currentPrice - storageCost;

  // Transport cost diff vs worst market (for FIND BETTER BUYER logic)
  const worstMarket = comparison[comparison.length - 1];
  const transportCostDiff = bestMarketData.netRealization - worstMarket.netRealization;

  // Determine action
  const { action, waitDays, confidence } = determineAction({
    currentPrice,
    predictedPrice,
    storageAvailability,
    weatherRisk,
    demand: bestMarketData.demand,
    trend,
    storageCostPerKgPerDay: cropConfig.storageCostPerKgPerDay,
    storageDays,
    transportCostDiff,
  });

  // Expected realization at wait price minus transport
  const expectedRealization =
    Math.round((predictedPrice.mid - bestMarketData.transportCostPerKg) * 10) / 10;

  // Financials
  const expectedRevenue = Math.round(predictedPrice.mid * quantity);
  const transportCostTotal = Math.round(bestMarketData.transportCostPerKg * quantity);
  const storageCostTotal = Math.round(storageCost * quantity);
  const estimatedProfit = expectedRevenue - transportCostTotal - storageCostTotal;

  // Build reasons
  const reasons = buildReasons({
    action,
    trend,
    demand: bestMarketData.demand,
    weatherRisk,
    storageAvailability,
    netBenefit,
    bestMarket: bestMarketData.name,
  });

  // Historical + forecast chart data — use farmer's local market for the chart
  const priceHistory = getHistoricalPrices(crop, location || bestMarketData.name);

  return {
    action,
    waitDays,
    currentPrice,
    predictedPriceMin: predictedPrice.min,
    predictedPriceMax: predictedPrice.max,
    bestMarket: bestMarketData.name,
    transportCostPerKg: bestMarketData.transportCostPerKg,
    expectedRealization,
    confidence,
    demand: bestMarketData.demand,
    weatherRisk,
    estimatedProfit,
    expectedRevenue,
    transportCostTotal,
    storageCostTotal,
    reasons,
    marketComparison: comparison,
    priceHistory,
    weather,
    cropConfig: {
      name: cropConfig.name,
      icon: cropConfig.icon,
      unit: cropConfig.unit,
    },
    // Context bundle for AI
    aiContext: {
      crop,
      quantity,
      location,
      quality,
      harvestDate,
      storageAvailability,
      action,
      waitDays,
      currentPrice,
      predictedPriceMin: predictedPrice.min,
      predictedPriceMax: predictedPrice.max,
      bestMarket: bestMarketData.name,
      demand: bestMarketData.demand,
      weatherRisk,
      trend,
      transportCostPerKg: bestMarketData.transportCostPerKg,
      expectedRealization,
      estimatedProfit,
      confidence,
    },
  };
};

module.exports = { analyze };
