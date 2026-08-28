import { Wheat, TrendingUp, BarChart2, CloudRain, Zap, IndianRupee } from 'lucide-react';
import { actionColor, formatCurrency, formatNumber } from '../utils/formatters.js';

const CROP_ICONS = {
  Tomato: '🍅', Onion: '🧅', Potato: '🥔', Brinjal: '🍆', Chilli: '🌶',
  Cabbage: '🥬', Cauliflower: '🥦', Rice: '🌾', Wheat: '🌾', Maize: '🌽',
  Sorghum: '🌾', Cotton: '🌿', Sugarcane: '🎋', Turmeric: '🟡', Groundnut: '🥜',
};

export default function SummaryCards({ result }) {
  if (result) {
    const colors = actionColor(result.action);
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Crop */}
        <Card
          icon={<span className="text-xl">{CROP_ICONS[result.cropConfig?.name] || '🌾'}</span>}
          label="Crop"
          value={result.cropConfig?.name}
          sub={`${Number(result.aiContext?.quantity || 0).toLocaleString('en-IN')} kg`}
          iconBg="bg-green-50"
        />
        {/* Price */}
        <Card
          icon={<TrendingUp className="w-5 h-5 text-primary-600" />}
          label="Current Price"
          value={`${formatCurrency(result.currentPrice)}/kg`}
          sub={result.aiContext?.location}
          iconBg="bg-primary-50"
        />
        {/* Demand */}
        <Card
          icon={<BarChart2 className={`w-5 h-5 ${result.demand === 'High' ? 'text-primary-600' : 'text-amber-500'}`} />}
          label="Demand"
          value={result.demand}
          sub={result.bestMarket}
          valueColor={result.demand === 'High' ? 'text-primary-600' : result.demand === 'Medium' ? 'text-amber-600' : 'text-red-500'}
          iconBg={result.demand === 'High' ? 'bg-primary-50' : 'bg-amber-50'}
        />
        {/* Weather */}
        <Card
          icon={<CloudRain className={`w-5 h-5 ${result.weatherRisk === 'Low' ? 'text-primary-600' : result.weatherRisk === 'Medium' ? 'text-amber-500' : 'text-red-500'}`} />}
          label="Weather Risk"
          value={result.weatherRisk}
          sub={result.aiContext?.location}
          valueColor={result.weatherRisk === 'Low' ? 'text-primary-600' : result.weatherRisk === 'Medium' ? 'text-amber-600' : 'text-red-500'}
          iconBg={result.weatherRisk === 'Low' ? 'bg-primary-50' : result.weatherRisk === 'Medium' ? 'bg-amber-50' : 'bg-red-50'}
        />
        {/* Profit */}
        <Card
          icon={<IndianRupee className="w-5 h-5 text-primary-600" />}
          label="Est. Profit"
          value={`₹${formatNumber(result.estimatedProfit)}`}
          sub="after transport & storage"
          iconBg="bg-primary-50"
        />
        {/* Action */}
        <div className={`${colors.bg} rounded-2xl p-4`}>
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center mb-3">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <p className="text-white/80 text-xs font-medium mb-0.5">AI Decision</p>
          <p className="text-white font-bold text-sm leading-tight">{result.action}</p>
          <p className="text-white/70 text-xs mt-0.5">
            {result.waitDays > 0 ? `Wait ${result.waitDays} days` : 'Act now'} · {result.confidence}%
          </p>
        </div>
      </div>
    );
  }

  // Placeholder state — still fills all 6 slots
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
      {PLACEHOLDER.map((c, i) => (
        <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${c.iconBg}`}>
            {c.icon}
          </div>
          <p className="text-xs font-medium text-gray-400 mb-0.5">{c.label}</p>
          <p className="font-bold text-sm text-gray-300">{c.value}</p>
          <p className="text-xs text-gray-300 mt-0.5">{c.sub}</p>
        </div>
      ))}
    </div>
  );
}

function Card({ icon, label, value, sub, iconBg = 'bg-gray-50', valueColor = 'text-gray-900' }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${iconBg}`}>
        {icon}
      </div>
      <p className="text-xs font-medium text-gray-500 mb-0.5">{label}</p>
      <p className={`font-bold text-sm leading-tight ${valueColor}`}>{value}</p>
      <p className="text-xs text-gray-400 mt-0.5 truncate">{sub}</p>
    </div>
  );
}

const PLACEHOLDER = [
  { icon: <span className="text-xl">🌾</span>, label: 'Crop', value: '—', sub: 'Select a crop', iconBg: 'bg-gray-50' },
  { icon: <TrendingUp className="w-5 h-5 text-gray-300" />, label: 'Current Price', value: '—', sub: 'Awaiting analysis', iconBg: 'bg-gray-50' },
  { icon: <BarChart2 className="w-5 h-5 text-gray-300" />, label: 'Demand', value: '—', sub: 'Awaiting analysis', iconBg: 'bg-gray-50' },
  { icon: <CloudRain className="w-5 h-5 text-gray-300" />, label: 'Weather Risk', value: '—', sub: 'Awaiting analysis', iconBg: 'bg-gray-50' },
  { icon: <IndianRupee className="w-5 h-5 text-gray-300" />, label: 'Est. Profit', value: '—', sub: 'Awaiting analysis', iconBg: 'bg-gray-50' },
  { icon: <Zap className="w-5 h-5 text-gray-300" />, label: 'AI Decision', value: 'Pending', sub: 'Analyze crop first', iconBg: 'bg-gray-50' },
];
