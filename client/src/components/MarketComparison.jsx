import { MapPin, Star, TrendingUp, TrendingDown, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import { formatCurrency } from '../utils/formatters.js';
import { useState } from 'react';

const TrendIcon = ({ trend }) => {
  if (trend === 'rising') return <TrendingUp className="w-3.5 h-3.5 text-primary-500" />;
  if (trend === 'falling') return <TrendingDown className="w-3.5 h-3.5 text-red-500" />;
  return <Minus className="w-3.5 h-3.5 text-gray-400" />;
};

const DemandBadge = ({ demand }) => {
  const cls =
    demand === 'High' ? 'bg-primary-100 text-primary-700' :
      demand === 'Medium' ? 'bg-amber-100 text-amber-700' :
        'bg-red-100 text-red-600';
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cls}`}>{demand}</span>;
};

export default function MarketComparison({ markets, crop, placeholder = false }) {
  const [showAll, setShowAll] = useState(false);

  if (placeholder || !markets?.length) {
    return (
      <div className="card text-center py-10 border-dashed border-2 border-gray-200">
        <MapPin className="w-10 h-10 text-gray-200 mx-auto mb-3" />
        <p className="font-semibold text-gray-500 mb-1">Market Comparison</p>
        <p className="text-sm text-gray-400">Analyze a crop to compare prices across all 12 markets.</p>
      </div>
    );
  }

  const maxNet = Math.max(...markets.map(m => m.netRealization));
  const visible = showAll ? markets : markets.slice(0, 6);

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">Where should you sell?</h3>
          <p className="text-sm text-gray-500 mt-0.5">
            {crop} — {markets.length} markets ranked by net realization after transport.
          </p>
        </div>
        <span className="text-xs bg-primary-50 text-primary-700 font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-3">
          {markets.length} markets
        </span>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b-2 border-gray-100">
              <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4 w-5">#</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Market</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Price/kg</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Trend</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Demand</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Transport</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-3 pr-4">Net Realization</th>
              <th className="text-left text-xs font-semibold text-gray-400 pb-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {visible.map((m, i) => {
              const barW = Math.round((m.netRealization / maxNet) * 100);
              return (
                <tr
                  key={m.name}
                  className={`${i === 0 ? 'bg-primary-50/40' : 'hover:bg-gray-50/60'} transition-colors`}
                >
                  <td className="py-3 pr-4">
                    <span className={`text-xs font-bold ${i === 0 ? 'text-primary-600' : 'text-gray-400'}`}>
                      {i + 1}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-gray-900 leading-tight">{m.name}</p>
                        <p className="text-xs text-gray-400">{m.state}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 font-semibold text-gray-900">{formatCurrency(m.currentPrice)}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-1">
                      <TrendIcon trend={m.trend} />
                      <span className="text-xs text-gray-600 capitalize">{m.trend}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4"><DemandBadge demand={m.demand} /></td>
                  <td className="py-3 pr-4 text-gray-500 text-sm">{formatCurrency(m.transportCostPerKg)}/kg</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <span className={`font-bold text-sm ${i === 0 ? 'text-primary-700' : 'text-gray-800'}`}>
                        {formatCurrency(m.netRealization)}/kg
                      </span>
                      {/* Mini bar */}
                      <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${i === 0 ? 'bg-primary-500' : 'bg-gray-300'}`}
                          style={{ width: `${barW}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3">
                    {i === 0 && (
                      <span className="flex items-center gap-1 text-xs font-semibold text-primary-700 bg-primary-100 px-2 py-1 rounded-full whitespace-nowrap">
                        <Star className="w-3 h-3 fill-primary-500 text-primary-500" /> Best
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-2">
        {visible.map((m, i) => (
          <div
            key={m.name}
            className={`rounded-xl p-3 border ${i === 0 ? 'border-primary-200 bg-primary-50/60' : 'border-gray-100 bg-gray-50'}`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold w-4 ${i === 0 ? 'text-primary-600' : 'text-gray-400'}`}>{i + 1}</span>
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{m.name}</p>
                  <p className="text-xs text-gray-400">{m.state}</p>
                </div>
              </div>
              {i === 0 && (
                <span className="text-xs font-semibold text-primary-700 bg-primary-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3 fill-primary-500 text-primary-500" /> Best
                </span>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div><p className="text-gray-400">Price</p><p className="font-semibold">{formatCurrency(m.currentPrice)}/kg</p></div>
              <div><p className="text-gray-400">Demand</p><DemandBadge demand={m.demand} /></div>
              <div><p className="text-gray-400">Transport</p><p className="font-semibold">{formatCurrency(m.transportCostPerKg)}/kg</p></div>
              <div><p className="text-gray-400">Net</p><p className={`font-bold ${i === 0 ? 'text-primary-700' : ''}`}>{formatCurrency(m.netRealization)}/kg</p></div>
            </div>
            {/* Bar */}
            <div className="mt-2 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${i === 0 ? 'bg-primary-500' : 'bg-gray-400'}`}
                style={{ width: `${Math.round((m.netRealization / maxNet) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Show more / less */}
      {markets.length > 6 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 mx-auto"
        >
          {showAll ? <><ChevronUp className="w-4 h-4" /> Show less</> : <><ChevronDown className="w-4 h-4" /> Show all {markets.length} markets</>}
        </button>
      )}

      <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
        * Demo market data. Net realization = market price × quality factor − transport cost.
      </p>
    </div>
  );
}
