import { useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import SummaryCards from '../components/SummaryCards.jsx';
import CropForm from '../components/CropForm.jsx';
import RecommendationCard from '../components/RecommendationCard.jsx';
import PriceChart from '../components/PriceChart.jsx';
import MarketComparison from '../components/MarketComparison.jsx';
import BuyerMatching from '../components/BuyerMatching.jsx';
import LogisticsCard from '../components/LogisticsCard.jsx';
import AIAssistant from '../components/AIAssistant.jsx';
import { recommendationsAPI } from '../services/api.js';
import { AlertCircle, FlaskConical, TrendingUp, MapPin, Users, MessageSquare, BarChart2, Zap } from 'lucide-react';

// ── Quick-tips shown before first analysis ─────────────────────────
const TIPS = [
  { icon: '🍅', title: 'Tomato, Hyderabad', desc: 'Trending upward this week. Good time to wait 2–3 days.' },
  { icon: '🌾', title: 'Rice, Vijayawada', desc: 'High demand. Sell now for best realization.' },
  { icon: '🌶', title: 'Chilli, Guntur', desc: 'Premium prices available. Grade A preferred.' },
  { icon: '🥜', title: 'Groundnut, Hyderabad', desc: 'Rising trend. Storage available? Wait for peak.' },
  { icon: '🌿', title: 'Cotton, Bengaluru', desc: 'Premium market prices up this fortnight.' },
  { icon: '🧅', title: 'Onion, Mumbai', desc: 'Highest net realization despite transport cost.' },
];

// ── Static market snapshot for "Market Insights" tab before analysis ─
const MARKET_SNAPSHOT = [
  { crop: '🍅 Tomato', hyd: 27, vij: 29, blr: 32, trend: 'rising' },
  { crop: '🧅 Onion', hyd: 20, vij: 19, blr: 25, trend: 'rising' },
  { crop: '🌾 Rice', hyd: 22, vij: 23, blr: 24, trend: 'stable' },
  { crop: '🌶 Chilli', hyd: 88, vij: 90, blr: 95, trend: 'rising' },
  { crop: '🌿 Cotton', hyd: 63, vij: 61, blr: 65, trend: 'rising' },
  { crop: '🌽 Maize', hyd: 17, vij: 18, blr: 19, trend: 'stable' },
  { crop: '🥜 Groundnut', hyd: 52, vij: 51, blr: 58, trend: 'rising' },
  { crop: '🟡 Turmeric', hyd: 97, vij: 93, blr: 102, trend: 'rising' },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const DEMO_FORM = {
    crop: 'Tomato', quantity: '4200', location: 'Hyderabad',
    quality: 'Grade A',
    harvestDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    storageAvailability: '1-3 days',
  };

  const handleAnalyze = async (form) => {
    setLoading(true);
    setError('');
    try {
      const res = await recommendationsAPI.analyze(form);
      setResult(res.data);
      setActiveTab('dashboard');
      setTimeout(() => document.getElementById('result-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    } catch (err) {
      setError(err.message || 'Analysis failed. Is the server running on port 5000?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* ══════════════════════════════════════════════
            DASHBOARD TAB
        ══════════════════════════════════════════════ */}
        {activeTab === 'dashboard' && (
          <>
            {/* Summary bar — always 6 cards */}
            <SummaryCards result={result} />

            {/* Error banner */}
            {error && (
              <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-red-700">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">Analysis failed</p>
                  <p className="mt-0.5 text-red-600">{error}</p>
                </div>
              </div>
            )}

            {/* ── Main layout: Form | Result ── */}
            <div className="grid lg:grid-cols-2 gap-6 items-start">
              {/* LEFT — always the form */}
              <div className="space-y-5">
                <CropForm onSubmit={handleAnalyze} loading={loading} />

                {/* Quick stats panel — shown only before first analysis */}
                {!result && (
                  <div className="card">
                    <div className="flex items-center gap-2 mb-4">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <h3 className="font-bold text-gray-900 text-sm">Today's Market Highlights</h3>
                      <span className="ml-auto text-xs text-gray-400">Demo data</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {TIPS.map((t, i) => (
                        <div key={i} className="flex items-start gap-2.5 bg-gray-50 rounded-xl p-3 hover:bg-primary-50/40 transition-colors cursor-default">
                          <span className="text-xl flex-shrink-0">{t.icon}</span>
                          <div className="min-w-0">
                            <p className="font-semibold text-gray-900 text-xs leading-tight truncate">{t.title}</p>
                            <p className="text-xs text-gray-500 mt-0.5 leading-tight">{t.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => handleAnalyze(DEMO_FORM)}
                      disabled={loading}
                      className="mt-4 w-full flex items-center justify-center gap-2 text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-4 py-2.5 rounded-xl hover:bg-amber-100 transition-colors"
                    >
                      <FlaskConical className="w-4 h-4" /> Run Demo: Tomato · 4200 kg · Hyderabad
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT — recommendation or waiting state */}
              <div id="result-anchor">
                {result ? (
                  <RecommendationCard result={result} />
                ) : (
                  <div className="card flex flex-col items-center justify-center py-16 text-center h-full min-h-[320px] border-dashed border-2 border-gray-200">
                    <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-4">
                      <Zap className="w-8 h-8 text-primary-300" />
                    </div>
                    <p className="font-semibold text-gray-700 text-lg mb-1">Your recommendation will appear here</p>
                    <p className="text-sm text-gray-400 max-w-xs">Fill in your crop details on the left and click <strong>Analyze My Crop</strong></p>
                    <div className="mt-6 grid grid-cols-2 gap-3 w-full max-w-xs">
                      {['SELL NOW', 'WAIT', 'STORE', 'FIND BETTER BUYER'].map(a => (
                        <div key={a} className="bg-gray-50 rounded-xl py-2 px-3 text-xs font-semibold text-gray-400 text-center border border-gray-100">
                          {a}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ── Bottom section — always show chart + logistics + market ── */}
            <div id="charts-section" className="grid lg:grid-cols-2 gap-6">
              <PriceChart
                data={result?.priceHistory}
                crop={result?.cropConfig?.name || 'Tomato'}
                market={result?.bestMarket || 'Hyderabad'}
                placeholder={!result}
              />
              <LogisticsCard result={result} placeholder={!result} />
            </div>

            <MarketComparison
              markets={result?.marketComparison}
              crop={result?.cropConfig?.name}
              placeholder={!result}
            />
          </>
        )}

        {/* ══════════════════════════════════════════════
            CROPS / BUYERS TAB
        ══════════════════════════════════════════════ */}
        {activeTab === 'crops' && (
          <div className="space-y-5 animate-fade-in">
            {result ? (
              <>
                {/* Crop summary banner */}
                <div className="card flex flex-wrap items-center gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-2xl">
                      {result.cropConfig?.icon || '🌾'}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{result.cropConfig?.name} · {Number(result.aiContext?.quantity).toLocaleString('en-IN')} kg</p>
                      <p className="text-sm text-gray-500">{result.aiContext?.quality} · {result.aiContext?.location}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 ml-auto flex-wrap">
                    <Pill label="Current Price" value={`₹${result.currentPrice}/kg`} color="primary" />
                    <Pill label="Demand" value={result.demand} color={result.demand === 'High' ? 'primary' : 'amber'} />
                    <Pill label="Best Market" value={result.bestMarket} color="primary" />
                  </div>
                </div>
                <BuyerMatching
                  crop={result.aiContext?.crop}
                  quantity={result.aiContext?.quantity}
                  quality={result.aiContext?.quality}
                />
              </>
            ) : (
              <div className="space-y-5">
                <div className="card text-center py-10">
                  <Users className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                  <p className="font-semibold text-gray-600 mb-1">No crop analyzed yet</p>
                  <p className="text-sm text-gray-400 mb-4">Analyze a crop first to find matching buyers.</p>
                  <button onClick={() => setActiveTab('dashboard')} className="btn-primary mx-auto">
                    Go to Dashboard
                  </button>
                </div>
                {/* Show all buyers as a directory */}
                <AllBuyersPreview />
              </div>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════
            MARKET INSIGHTS TAB
        ══════════════════════════════════════════════ */}
        {activeTab === 'market' && (
          <div className="space-y-5 animate-fade-in">
            {result ? (
              <>
                <PriceChart
                  data={result.priceHistory}
                  crop={result.cropConfig?.name}
                  market={result.bestMarket}
                />
                <MarketComparison markets={result.marketComparison} crop={result.cropConfig?.name} />
              </>
            ) : (
              <>
                {/* Static price snapshot — always visible */}
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">Market Price Snapshot</h3>
                      <p className="text-sm text-gray-500 mt-0.5">Demo prices across key markets today.</p>
                    </div>
                    <span className="text-xs bg-amber-50 text-amber-700 font-semibold px-2.5 py-1 rounded-full">Demo data</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b-2 border-gray-100">
                          <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Crop</th>
                          <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Hyderabad</th>
                          <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Vijayawada</th>
                          <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Bengaluru</th>
                          <th className="text-left text-xs font-semibold text-gray-400 pb-3">Trend</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {MARKET_SNAPSHOT.map(row => (
                          <tr key={row.crop} className="hover:bg-gray-50 transition-colors">
                            <td className="py-2.5 pr-4 font-medium text-gray-900">{row.crop}</td>
                            <td className="py-2.5 pr-4 text-gray-700">₹{row.hyd}/kg</td>
                            <td className="py-2.5 pr-4 text-gray-700">₹{row.vij}/kg</td>
                            <td className="py-2.5 pr-4 font-semibold text-primary-700">₹{row.blr}/kg</td>
                            <td className="py-2.5">
                              {row.trend === 'rising'
                                ? <span className="flex items-center gap-1 text-xs text-primary-600 font-semibold"><TrendingUp className="w-3.5 h-3.5" /> Rising</span>
                                : <span className="text-xs text-gray-400 font-medium">Stable</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-xs text-gray-400 mt-3">* Prices in ₹/kg. Demo data only.</p>
                </div>
                <div className="card text-center py-10">
                  <BarChart2 className="w-10 h-10 text-gray-200 mx-auto mb-3" />
                  <p className="font-semibold text-gray-600 mb-1">Analyze a crop to see personalized charts</p>
                  <p className="text-sm text-gray-400 mb-4">Price trend chart and full market comparison will appear here.</p>
                  <button onClick={() => setActiveTab('dashboard')} className="btn-primary mx-auto">
                    Analyze a Crop
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* ══════════════════════════════════════════════
            AI ASSISTANT TAB
        ══════════════════════════════════════════════ */}
        {activeTab === 'assistant' && (
          <div className="grid lg:grid-cols-3 gap-6 animate-fade-in">
            <div className="lg:col-span-2">
              <AIAssistant context={result?.aiContext || null} />
            </div>
            <div className="space-y-4">
              {/* Context panel */}
              <div className="card">
                <h4 className="font-bold text-gray-900 text-sm mb-3 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary-500" /> Current Context
                </h4>
                {result ? (
                  <div className="space-y-2 text-xs">
                    {[
                      ['Crop', result.cropConfig?.name],
                      ['Quantity', `${Number(result.aiContext?.quantity).toLocaleString('en-IN')} kg`],
                      ['Location', result.aiContext?.location],
                      ['Quality', result.aiContext?.quality],
                      ['Decision', result.action],
                      ['Confidence', `${result.confidence}%`],
                      ['Best Market', result.bestMarket],
                      ['Price Now', `₹${result.currentPrice}/kg`],
                      ['Expected', `₹${result.predictedPriceMin}–${result.predictedPriceMax}/kg`],
                    ].map(([k, v]) => (
                      <div key={k} className="flex justify-between items-center py-1 border-b border-gray-50 last:border-0">
                        <span className="text-gray-400">{k}</span>
                        <span className="font-semibold text-gray-700">{v}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-gray-400">Analyze a crop first to load context into the assistant.</p>
                )}
              </div>
              {/* Sample questions */}
              <div className="card">
                <h4 className="font-bold text-gray-900 text-sm mb-3">Sample Questions</h4>
                <div className="space-y-2">
                  {[
                    'Why should I wait?',
                    'What if I have no storage?',
                    'Which market gives the best profit?',
                    'Should I sell tomorrow?',
                    'Explain this simply.',
                    'What are the risks?',
                  ].map(q => (
                    <div key={q} className="text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2 border border-gray-100">
                      "{q}"
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

// ── Small helper components ────────────────────────────────────────────

function Pill({ label, value, color = 'primary' }) {
  const cls = color === 'amber'
    ? 'bg-amber-50 text-amber-700 border-amber-100'
    : 'bg-primary-50 text-primary-700 border-primary-100';
  return (
    <div className={`border rounded-xl px-3 py-1.5 ${cls}`}>
      <p className="text-xs opacity-70">{label}</p>
      <p className="text-sm font-bold">{value}</p>
    </div>
  );
}

function AllBuyersPreview() {
  const PREVIEW = [
    { name: 'FreshKart Foods', loc: 'Hyderabad', crops: 'Tomato, Onion, Brinjal', verified: true, rating: 4.7 },
    { name: 'Green Valley Exports', loc: 'Bengaluru', crops: 'Cotton, Wheat, Rice', verified: true, rating: 4.9 },
    { name: 'Guntur Spice Merchants', loc: 'Guntur', crops: 'Chilli, Turmeric', verified: true, rating: 4.8 },
    { name: 'Krishna Rice Mills', loc: 'Vijayawada', crops: 'Rice, Wheat, Sorghum', verified: true, rating: 4.5 },
    { name: 'Vidarbha Cotton Ginners', loc: 'Hyderabad', crops: 'Cotton', verified: true, rating: 4.6 },
    { name: 'Bharat Oils & Feeds', loc: 'Hyderabad', crops: 'Groundnut, Maize, Sugarcane', verified: true, rating: 4.4 },
  ];
  return (
    <div className="card">
      <h3 className="font-bold text-gray-900 text-lg mb-1">Registered Buyers</h3>
      <p className="text-sm text-gray-500 mb-4">Analyze a crop to get personalized buyer matches.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {PREVIEW.map(b => (
          <div key={b.name} className="flex items-start gap-3 bg-gray-50 rounded-xl p-3 border border-gray-100">
            <div className="w-9 h-9 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-primary-700 text-sm">
              {b.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <p className="font-semibold text-gray-900 text-sm">{b.name}</p>
                {b.verified && <span className="text-xs text-primary-600 font-medium">✓</span>}
                <span className="text-xs text-gray-400">⭐ {b.rating}</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 truncate">{b.loc} · {b.crops}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
