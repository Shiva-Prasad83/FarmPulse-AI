/**
 * DEMO DATA — Simulated crop base prices for demonstration purposes.
 * Not live government or exchange data.
 */
const crops = [
  // ── Vegetables ──────────────────────────────────────────────────
  { name: 'Tomato', unit: 'kg', basePrice: 27, minPrice: 18, maxPrice: 45, perishable: true, storageCostPerKgPerDay: 0.50, category: 'Vegetable', icon: '🍅' },
  { name: 'Onion', unit: 'kg', basePrice: 18, minPrice: 8, maxPrice: 50, perishable: true, storageCostPerKgPerDay: 0.30, category: 'Vegetable', icon: '🧅' },
  { name: 'Potato', unit: 'kg', basePrice: 20, minPrice: 10, maxPrice: 35, perishable: true, storageCostPerKgPerDay: 0.25, category: 'Vegetable', icon: '🥔' },
  { name: 'Brinjal', unit: 'kg', basePrice: 22, minPrice: 12, maxPrice: 40, perishable: true, storageCostPerKgPerDay: 0.55, category: 'Vegetable', icon: '🍆' },
  { name: 'Chilli', unit: 'kg', basePrice: 85, minPrice: 50, maxPrice: 140, perishable: true, storageCostPerKgPerDay: 0.60, category: 'Vegetable', icon: '🌶' },
  { name: 'Cabbage', unit: 'kg', basePrice: 15, minPrice: 8, maxPrice: 28, perishable: true, storageCostPerKgPerDay: 0.45, category: 'Vegetable', icon: '🥬' },
  { name: 'Cauliflower', unit: 'kg', basePrice: 25, minPrice: 12, maxPrice: 45, perishable: true, storageCostPerKgPerDay: 0.50, category: 'Vegetable', icon: '🥦' },
  // ── Grains ──────────────────────────────────────────────────────
  { name: 'Rice', unit: 'kg', basePrice: 22, minPrice: 18, maxPrice: 30, perishable: false, storageCostPerKgPerDay: 0.10, category: 'Grain', icon: '🌾' },
  { name: 'Wheat', unit: 'kg', basePrice: 20, minPrice: 16, maxPrice: 28, perishable: false, storageCostPerKgPerDay: 0.10, category: 'Grain', icon: '🌾' },
  { name: 'Maize', unit: 'kg', basePrice: 17, minPrice: 13, maxPrice: 24, perishable: false, storageCostPerKgPerDay: 0.08, category: 'Grain', icon: '🌽' },
  { name: 'Sorghum', unit: 'kg', basePrice: 18, minPrice: 14, maxPrice: 26, perishable: false, storageCostPerKgPerDay: 0.08, category: 'Grain', icon: '🌾' },
  // ── Cash Crops / Spices / Oilseeds ──────────────────────────────
  { name: 'Cotton', unit: 'kg', basePrice: 62, minPrice: 50, maxPrice: 80, perishable: false, storageCostPerKgPerDay: 0.05, category: 'Cash Crop', icon: '🌿' },
  { name: 'Sugarcane', unit: 'kg', basePrice: 3.5, minPrice: 2.8, maxPrice: 4.5, perishable: true, storageCostPerKgPerDay: 0.02, category: 'Cash Crop', icon: '🎋' },
  { name: 'Turmeric', unit: 'kg', basePrice: 95, minPrice: 60, maxPrice: 140, perishable: false, storageCostPerKgPerDay: 0.15, category: 'Spice', icon: '🟡' },
  { name: 'Groundnut', unit: 'kg', basePrice: 50, minPrice: 40, maxPrice: 68, perishable: false, storageCostPerKgPerDay: 0.10, category: 'Oilseed', icon: '🥜' },
];

module.exports = crops;
