/**
 * DEMO DATA — Simulated weather risk data for demonstration purposes only.
 */
const weatherData = {
  Hyderabad: {
    current: 'Partly Cloudy', tempC: 32, humidity: 68, rainProbability: 30, risk: 'Medium',
    forecast: [
      { day: 'Today', condition: 'Partly Cloudy', rainProb: 30, risk: 'Medium' },
      { day: 'Tomorrow', condition: 'Light Rain', rainProb: 55, risk: 'Medium' },
      { day: 'Day 3', condition: 'Clear', rainProb: 10, risk: 'Low' },
      { day: 'Day 4', condition: 'Clear', rainProb: 5, risk: 'Low' },
      { day: 'Day 5', condition: 'Partly Cloudy', rainProb: 20, risk: 'Low' },
    ],
    advisory: 'Short-term rainfall may temporarily affect supply and boost prices slightly.',
  },
  Vijayawada: {
    current: 'Sunny', tempC: 35, humidity: 60, rainProbability: 10, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Sunny', rainProb: 10, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Sunny', rainProb: 5, risk: 'Low' },
      { day: 'Day 3', condition: 'Partly Cloudy', rainProb: 15, risk: 'Low' },
      { day: 'Day 4', condition: 'Sunny', rainProb: 8, risk: 'Low' },
      { day: 'Day 5', condition: 'Sunny', rainProb: 10, risk: 'Low' },
    ],
    advisory: 'Clear weather conditions. Good days for transport.',
  },
  Warangal: {
    current: 'Overcast', tempC: 30, humidity: 75, rainProbability: 60, risk: 'High',
    forecast: [
      { day: 'Today', condition: 'Heavy Rain', rainProb: 80, risk: 'High' },
      { day: 'Tomorrow', condition: 'Moderate Rain', rainProb: 65, risk: 'High' },
      { day: 'Day 3', condition: 'Light Rain', rainProb: 40, risk: 'Medium' },
      { day: 'Day 4', condition: 'Partly Cloudy', rainProb: 20, risk: 'Low' },
      { day: 'Day 5', condition: 'Clear', rainProb: 10, risk: 'Low' },
    ],
    advisory: 'Heavy rainfall expected. High transport and spoilage risk. Consider delaying transport.',
  },
  Bengaluru: {
    current: 'Clear', tempC: 27, humidity: 55, rainProbability: 15, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Clear', rainProb: 10, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Clear', rainProb: 10, risk: 'Low' },
      { day: 'Day 3', condition: 'Partly Cloudy', rainProb: 20, risk: 'Low' },
      { day: 'Day 4', condition: 'Partly Cloudy', rainProb: 25, risk: 'Low' },
      { day: 'Day 5', condition: 'Light Rain', rainProb: 35, risk: 'Medium' },
    ],
    advisory: 'Good conditions. Longer transport route manageable.',
  },
  Pune: {
    current: 'Partly Cloudy', tempC: 29, humidity: 65, rainProbability: 40, risk: 'Medium',
    forecast: [
      { day: 'Today', condition: 'Partly Cloudy', rainProb: 35, risk: 'Medium' },
      { day: 'Tomorrow', condition: 'Moderate Rain', rainProb: 55, risk: 'Medium' },
      { day: 'Day 3', condition: 'Heavy Rain', rainProb: 70, risk: 'High' },
      { day: 'Day 4', condition: 'Light Rain', rainProb: 40, risk: 'Medium' },
      { day: 'Day 5', condition: 'Partly Cloudy', rainProb: 25, risk: 'Low' },
    ],
    advisory: 'Rainfall expected mid-week. Plan transport for early days.',
  },
  Chennai: {
    current: 'Sunny', tempC: 36, humidity: 70, rainProbability: 20, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Sunny', rainProb: 15, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Sunny', rainProb: 10, risk: 'Low' },
      { day: 'Day 3', condition: 'Partly Cloudy', rainProb: 25, risk: 'Low' },
      { day: 'Day 4', condition: 'Light Rain', rainProb: 40, risk: 'Medium' },
      { day: 'Day 5', condition: 'Partly Cloudy', rainProb: 20, risk: 'Low' },
    ],
    advisory: 'Mostly clear with occasional showers late week. Good transport window early.',
  },
  Mumbai: {
    current: 'Humid & Cloudy', tempC: 33, humidity: 82, rainProbability: 50, risk: 'Medium',
    forecast: [
      { day: 'Today', condition: 'Partly Cloudy', rainProb: 45, risk: 'Medium' },
      { day: 'Tomorrow', condition: 'Moderate Rain', rainProb: 60, risk: 'Medium' },
      { day: 'Day 3', condition: 'Heavy Rain', rainProb: 75, risk: 'High' },
      { day: 'Day 4', condition: 'Moderate Rain', rainProb: 55, risk: 'Medium' },
      { day: 'Day 5', condition: 'Light Rain', rainProb: 35, risk: 'Medium' },
    ],
    advisory: 'High humidity and rain expected. Factor in spoilage risk for perishables.',
  },
  Nagpur: {
    current: 'Clear', tempC: 34, humidity: 50, rainProbability: 10, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Clear', rainProb: 10, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Clear', rainProb: 8, risk: 'Low' },
      { day: 'Day 3', condition: 'Sunny', rainProb: 5, risk: 'Low' },
      { day: 'Day 4', condition: 'Partly Cloudy', rainProb: 15, risk: 'Low' },
      { day: 'Day 5', condition: 'Sunny', rainProb: 10, risk: 'Low' },
    ],
    advisory: 'Excellent transport conditions this week.',
  },
  Kurnool: {
    current: 'Sunny', tempC: 36, humidity: 55, rainProbability: 12, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Sunny', rainProb: 10, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Clear', rainProb: 8, risk: 'Low' },
      { day: 'Day 3', condition: 'Sunny', rainProb: 12, risk: 'Low' },
      { day: 'Day 4', condition: 'Partly Cloudy', rainProb: 20, risk: 'Low' },
      { day: 'Day 5', condition: 'Clear', rainProb: 10, risk: 'Low' },
    ],
    advisory: 'Hot and dry. Ideal transport conditions.',
  },
  Nizamabad: {
    current: 'Partly Cloudy', tempC: 31, humidity: 63, rainProbability: 25, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Partly Cloudy', rainProb: 25, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Light Rain', rainProb: 40, risk: 'Medium' },
      { day: 'Day 3', condition: 'Clear', rainProb: 15, risk: 'Low' },
      { day: 'Day 4', condition: 'Clear', rainProb: 10, risk: 'Low' },
      { day: 'Day 5', condition: 'Sunny', rainProb: 8, risk: 'Low' },
    ],
    advisory: 'Mild weather. Short rain window tomorrow, then clear.',
  },
  Guntur: {
    current: 'Hot & Sunny', tempC: 38, humidity: 52, rainProbability: 8, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Sunny', rainProb: 8, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Sunny', rainProb: 5, risk: 'Low' },
      { day: 'Day 3', condition: 'Clear', rainProb: 10, risk: 'Low' },
      { day: 'Day 4', condition: 'Partly Cloudy', rainProb: 18, risk: 'Low' },
      { day: 'Day 5', condition: 'Sunny', rainProb: 8, risk: 'Low' },
    ],
    advisory: 'Hot and dry all week. Excellent for Cotton and Chilli drying.',
  },
  Nellore: {
    current: 'Partly Cloudy', tempC: 34, humidity: 66, rainProbability: 22, risk: 'Low',
    forecast: [
      { day: 'Today', condition: 'Partly Cloudy', rainProb: 20, risk: 'Low' },
      { day: 'Tomorrow', condition: 'Partly Cloudy', rainProb: 25, risk: 'Low' },
      { day: 'Day 3', condition: 'Light Rain', rainProb: 38, risk: 'Medium' },
      { day: 'Day 4', condition: 'Clear', rainProb: 15, risk: 'Low' },
      { day: 'Day 5', condition: 'Sunny', rainProb: 10, risk: 'Low' },
    ],
    advisory: 'Mostly manageable. Light showers mid-week, plan accordingly.',
  },
};

const getWeatherForLocation = (location) =>
  weatherData[location] || weatherData['Hyderabad'];

module.exports = { weatherData, getWeatherForLocation };
