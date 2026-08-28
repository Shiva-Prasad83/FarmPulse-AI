/**
 * DEMO DATA — Simulated historical price data for demonstration purposes.
 * AI forecast is based on pattern analysis of this demo data only.
 * Not live APMC or government market data.
 */

const generateHistory = (basePrice, trend, days = 14) => {
  const history = [];
  const today = new Date();
  let price = basePrice;

  for (let i = days; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    // Simulate realistic price movement
    const noise = (Math.random() - 0.5) * 2;
    if (trend === 'rising') price += 0.3 + noise * 0.5;
    else if (trend === 'falling') price -= 0.3 + noise * 0.5;
    else price += noise * 0.8;

    price = Math.max(basePrice * 0.7, Math.min(basePrice * 1.4, price));

    history.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 10) / 10,
      type: 'historical',
    });
  }
  return history;
};

const generateForecast = (lastPrice, trend, days = 7) => {
  const forecast = [];
  const today = new Date();
  let price = lastPrice;

  for (let i = 1; i <= days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    const noise = (Math.random() - 0.5) * 1.5;
    if (trend === 'rising') price += 0.5 + noise * 0.3;
    else if (trend === 'falling') price -= 0.4 + noise * 0.3;
    else price += noise * 0.6;

    forecast.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 10) / 10,
      type: 'forecast',
    });
  }
  return forecast;
};

// Deterministic price series for the demo scenario (Tomato/Hyderabad)
const tomatoHyderabadHistory = [
  { date: 'D-14', price: 24.0, type: 'historical' },
  { date: 'D-13', price: 23.5, type: 'historical' },
  { date: 'D-12', price: 24.5, type: 'historical' },
  { date: 'D-11', price: 25.0, type: 'historical' },
  { date: 'D-10', price: 24.8, type: 'historical' },
  { date: 'D-9',  price: 25.5, type: 'historical' },
  { date: 'D-8',  price: 26.0, type: 'historical' },
  { date: 'D-7',  price: 25.8, type: 'historical' },
  { date: 'D-6',  price: 26.5, type: 'historical' },
  { date: 'D-5',  price: 27.0, type: 'historical' },
  { date: 'D-4',  price: 26.8, type: 'historical' },
  { date: 'D-3',  price: 27.2, type: 'historical' },
  { date: 'D-2',  price: 27.5, type: 'historical' },
  { date: 'D-1',  price: 27.0, type: 'historical' },
  { date: 'Today', price: 27.0, type: 'current' },
  { date: 'D+1',  price: 27.8, type: 'forecast' },
  { date: 'D+2',  price: 28.5, type: 'forecast' },
  { date: 'D+3',  price: 29.5, type: 'forecast' },
  { date: 'D+4',  price: 30.2, type: 'forecast' },
  { date: 'D+5',  price: 31.0, type: 'forecast' },
  { date: 'D+6',  price: 30.5, type: 'forecast' },
  { date: 'D+7',  price: 29.8, type: 'forecast' },
];

const getHistoricalPrices = (crop, market) => {
  // Return deterministic series for the main demo scenario
  if (crop === 'Tomato' && market === 'Hyderabad') {
    return tomatoHyderabadHistory;
  }

  // Generate dynamic series for other combinations
  const markets = require('./markets');
  const marketData = markets.find((m) => m.name === market);
  if (!marketData || !marketData.prices[crop]) return tomatoHyderabadHistory;

  const { current, trend } = marketData.prices[crop];
  const history = generateHistory(current, trend, 14);
  const lastPrice = history[history.length - 1].price;

  // Label dates relative to today
  const labeled = history.map((h, i) => ({
    ...h,
    date: i === history.length - 1 ? 'Today' : `D-${history.length - 1 - i}`,
  }));
  labeled[labeled.length - 1].type = 'current';

  const forecast = generateForecast(lastPrice, trend, 7).map((f, i) => ({
    ...f,
    date: `D+${i + 1}`,
  }));

  return [...labeled, ...forecast];
};

module.exports = { getHistoricalPrices, tomatoHyderabadHistory };
