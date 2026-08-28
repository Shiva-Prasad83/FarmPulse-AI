const marketsData = require('../data/markets');
const { getHistoricalPrices } = require('../data/historicalPrices');
const { getWeatherForLocation } = require('../data/weather');

const getMarkets = (req, res) => {
  const { crop } = req.query;

  const result = marketsData.map((m) => {
    const cropInfo = crop ? m.prices[crop] : null;
    return {
      name: m.name,
      state: m.state,
      transportCostPerKg: m.transportCostPerKg,
      distanceKm: m.distanceKm,
      marketType: m.marketType,
      ...(cropInfo && {
        currentPrice: cropInfo.current,
        demand: cropInfo.demand,
        trend: cropInfo.trend,
      }),
    };
  });

  res.json({ markets: result });
};

const getPriceHistory = (req, res) => {
  const { crop, market } = req.query;
  if (!crop || !market)
    return res.status(400).json({ message: 'crop and market query params are required.' });

  const history = getHistoricalPrices(crop, market);
  res.json({ history });
};

const getWeather = (req, res) => {
  const { location } = req.query;
  const weather = getWeatherForLocation(location || 'Hyderabad');
  res.json({ weather });
};

module.exports = { getMarkets, getPriceHistory, getWeather };
