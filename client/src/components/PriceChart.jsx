import {
  ResponsiveContainer, ComposedChart, Line, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine,
} from 'recharts';
import { TrendingUp } from 'lucide-react';

// Static placeholder data shown before any analysis
const PLACEHOLDER_DATA = [
  { date: 'D-14', price: 24.0, type: 'historical' },
  { date: 'D-12', price: 23.5, type: 'historical' },
  { date: 'D-10', price: 25.0, type: 'historical' },
  { date: 'D-8', price: 26.0, type: 'historical' },
  { date: 'D-6', price: 25.5, type: 'historical' },
  { date: 'D-4', price: 27.0, type: 'historical' },
  { date: 'D-2', price: 26.8, type: 'historical' },
  { date: 'Today', price: 27.0, type: 'current' },
  { date: 'D+2', price: 28.0, type: 'forecast' },
  { date: 'D+4', price: 29.5, type: 'forecast' },
  { date: 'D+6', price: 30.5, type: 'forecast' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-semibold text-gray-600 mb-1 text-xs">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="font-bold">
          ₹{Number(p.value).toFixed(1)}/kg
        </p>
      ))}
    </div>
  );
};

export default function PriceChart({ data, crop = 'Tomato', market = 'Hyderabad', placeholder = false }) {
  const chartData = placeholder ? PLACEHOLDER_DATA : (data || PLACEHOLDER_DATA);

  const historical = chartData.filter(d => d.type !== 'forecast');
  const forecast = chartData.filter(d => d.type !== 'historical');
  const todayDate = chartData.find(d => d.type === 'current')?.date;

  const prices = chartData.map(d => d.price).filter(Boolean);
  const minPrice = Math.min(...prices) - 2;
  const maxPrice = Math.max(...prices) + 2;

  return (
    <div className="card h-full flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">
            {crop} Price Trend
            {placeholder && <span className="ml-2 text-xs font-normal text-gray-400">(sample)</span>}
          </h3>
          <p className="text-sm text-gray-500 mt-0.5">
            {market} — 14-day history + 7-day AI forecast
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400 flex-shrink-0">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-primary-500 inline-block rounded" />Historical
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-5 border-t-2 border-dashed border-amber-400 inline-block" />Forecast
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className={`h-56 mt-4 flex-1 ${placeholder ? 'opacity-40' : ''}`}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <defs>
              <linearGradient id="histGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} interval={2} />
            <YAxis domain={[minPrice, maxPrice]} tick={{ fontSize: 10, fill: '#9ca3af' }} tickLine={false} axisLine={false} tickFormatter={v => `₹${v}`} width={44} />
            <Tooltip content={<CustomTooltip />} />
            {todayDate && (
              <ReferenceLine x={todayDate} stroke="#d1d5db" strokeDasharray="4 2"
                label={{ value: 'Today', position: 'insideTopRight', fontSize: 9, fill: '#9ca3af' }} />
            )}
            <Area type="monotone" dataKey="price" data={historical}
              stroke="#22c55e" strokeWidth={2.5} fill="url(#histGrad)"
              dot={false} activeDot={{ r: 4, fill: '#22c55e', strokeWidth: 0 }} name="Historical" />
            <Line type="monotone" dataKey="price" data={forecast}
              stroke="#f59e0b" strokeWidth={2.5} strokeDasharray="5 3"
              dot={false} activeDot={{ r: 4, fill: '#f59e0b', strokeWidth: 0 }} name="Forecast" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {placeholder && (
        <div className="flex items-center justify-center gap-2 mt-2 text-sm text-gray-400">
          <TrendingUp className="w-4 h-4" />
          <span>Analyze a crop to see live price trend data</span>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-2 pt-2 border-t border-gray-50">
        📊 AI forecast based on historical demo patterns. Not a guaranteed price prediction.
      </p>
    </div>
  );
}
