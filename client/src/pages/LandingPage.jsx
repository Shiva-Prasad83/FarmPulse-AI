import { useNavigate } from 'react-router-dom';
import {
  TrendingUp, Zap, BarChart2, MapPin, ShieldCheck,
  ChevronRight, Sprout, CloudRain, Truck, Star
} from 'lucide-react';

const STEPS = [
  { icon: <Sprout className="w-6 h-6" />, title: 'Enter Crop Details', desc: 'Tell us your crop, quantity, location, quality and available storage.' },
  { icon: <BarChart2 className="w-6 h-6" />, title: 'AI Analyzes Market', desc: 'We combine price trends, demand, weather and transport costs in real time.' },
  { icon: <Zap className="w-6 h-6" />, title: 'Get Your Decision', desc: 'Receive a clear SELL / WAIT / STORE / FIND BETTER BUYER recommendation.' },
  { icon: <TrendingUp className="w-6 h-6" />, title: 'Maximize Profit', desc: 'See exactly why, which market, which buyer and how much to expect.' },
];

const BENEFITS = [
  { icon: <TrendingUp className="w-5 h-5 text-primary-600" />, title: 'Price Trend Analysis', desc: 'Track 14-day history and AI-forecast price movements for your crop.' },
  { icon: <MapPin className="w-5 h-5 text-primary-600" />, title: 'Market Comparison', desc: 'Compare up to 5 markets — net realization after transport costs included.' },
  { icon: <CloudRain className="w-5 h-5 text-primary-600" />, title: 'Weather Intelligence', desc: 'Weather risk is factored in so you never get caught by supply disruptions.' },
  { icon: <Truck className="w-5 h-5 text-primary-600" />, title: 'Logistics Estimate', desc: 'Know your transport cost, route and travel time before you commit.' },
  { icon: <ShieldCheck className="w-5 h-5 text-primary-600" />, title: 'Verified Buyers', desc: 'Ranked buyer suggestions based on price offered, distance, and rating.' },
  { icon: <Zap className="w-5 h-5 text-primary-600" />, title: 'Explainable AI', desc: 'Every recommendation comes with clear reasons a farmer can act on.' },
];

const EXAMPLE_REASONS = [
  { icon: '📈', factor: 'Price Trend', desc: 'Prices are expected to rise over the next 3 days.' },
  { icon: '📦', factor: 'Market Demand', desc: 'Demand in Hyderabad is currently high.' },
  { icon: '🌦', factor: 'Weather', desc: 'Light rain may temporarily reduce supply, boosting prices.' },
  { icon: '🚚', factor: 'Transport', desc: 'Hyderabad offers a lower net transport cost.' },
  { icon: '🏪', factor: 'Storage', desc: 'Short-term storage makes waiting 3 days feasible.' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  const scrollToHow = () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-white">
      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌾</span>
            <span className="font-bold text-gray-900 text-lg">FarmPulse <span className="text-primary-600">AI</span></span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/auth')} className="btn-ghost hidden sm:block text-sm">Sign In</button>
            <button onClick={() => navigate('/dashboard')} className="btn-primary text-sm py-2 px-5">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-amber-50 pt-20 pb-24 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Star className="w-3 h-3" /> Hackathon MVP — Demo Prototype
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Know <span className="text-primary-600">where</span> to sell.<br />
              Know <span className="text-primary-600">when</span> to sell.
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              FarmPulse AI turns market prices, demand, weather and logistics data into a
              single selling decision every farmer can act on immediately.
            </p>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => navigate('/dashboard')} className="btn-primary flex items-center gap-2">
                Get Started <ChevronRight className="w-4 h-4" />
              </button>
              <button onClick={scrollToHow} className="btn-secondary">
                See How It Works
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-4">
              No signup required · Uses demo market data · Free to try
            </p>
          </div>

          {/* Right — dashboard preview card */}
          <div className="animate-slide-up">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 max-w-sm mx-auto lg:ml-auto">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">🌾</span>
                <span className="font-bold text-sm text-gray-900">FarmPulse AI</span>
                <span className="ml-auto text-xs text-gray-400">AI Market Recommendation</span>
              </div>
              <div className="text-center py-5 bg-amber-500 rounded-2xl mb-4">
                <p className="text-amber-100 text-xs font-medium mb-1">RECOMMENDED ACTION</p>
                <p className="text-white text-3xl font-extrabold">WAIT 3 DAYS</p>
                <p className="text-amber-100 text-sm mt-1">84% confidence</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  ['Current Price', '₹27/kg'],
                  ['Expected Price', '₹28–31/kg'],
                  ['Best Market', 'Hyderabad'],
                  ['Demand', 'HIGH 📦'],
                  ['Weather Risk', 'MEDIUM 🌦'],
                  ['Transport', '₹3.20/kg'],
                ].map(([k, v]) => (
                  <div key={k} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-gray-500 text-xs">{k}</p>
                    <p className="font-semibold text-gray-900 mt-0.5">{v}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 font-medium mb-2">Why wait?</p>
                {EXAMPLE_REASONS.slice(0, 3).map((r) => (
                  <div key={r.factor} className="flex items-start gap-2 mb-1.5">
                    <span className="text-sm">{r.icon}</span>
                    <p className="text-xs text-gray-600">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">How it works</h2>
            <p className="text-gray-500 text-lg">From crop details to decision in under 30 seconds.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, i) => (
              <div key={i} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-primary-100 z-0" style={{width: 'calc(100% - 80px)', left: '100%'}} />
                )}
                <div className="card text-center relative z-10">
                  <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    {step.icon}
                  </div>
                  <div className="w-6 h-6 bg-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center mx-auto mb-3">
                    {i + 1}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Everything a farmer needs</h2>
            <p className="text-gray-500 text-lg">One dashboard. Six intelligence layers. One clear decision.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b, i) => (
              <div key={i} className="card-hover">
                <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  {b.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXAMPLE RECOMMENDATION ── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              One recommendation.<br />Five reasons. Complete clarity.
            </h2>
            <p className="text-gray-500 text-lg mb-6 leading-relaxed">
              FarmPulse AI doesn't just say "wait" — it tells you exactly why, for how long,
              what to expect, and where to sell.
            </p>
            <button onClick={() => navigate('/dashboard')} className="btn-primary flex items-center gap-2 w-fit">
              Try it with your crop <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {EXAMPLE_REASONS.map((r) => (
              <div key={r.factor} className="flex items-start gap-4 bg-gray-50 rounded-2xl p-4">
                <span className="text-2xl">{r.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{r.factor}</p>
                  <p className="text-gray-500 text-sm mt-0.5">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 bg-primary-600">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to make smarter selling decisions?</h2>
          <p className="text-primary-100 text-lg mb-8">Enter your crop details and get an AI recommendation in seconds.</p>
          <button onClick={() => navigate('/dashboard')} className="bg-white text-primary-700 font-bold px-8 py-4 rounded-2xl hover:bg-primary-50 transition-colors shadow-lg text-lg">
            Analyze My Crop Now
          </button>
          <p className="text-primary-200 text-xs mt-4">
            Demo prototype using simulated market data. Not financial advice.
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-gray-400 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌾</span>
            <span className="font-bold text-white">FarmPulse AI</span>
            <span className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded-full ml-1">Demo</span>
          </div>
          <p className="text-xs text-center">
            This prototype uses simulated demo data. Not intended as guaranteed financial or market advice.
          </p>
          <p className="text-xs">© 2026 FarmPulse AI</p>
        </div>
      </footer>
    </div>
  );
}
