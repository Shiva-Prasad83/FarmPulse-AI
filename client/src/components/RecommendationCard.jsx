import { actionColor, demandColor, riskColor, formatCurrency, formatNumber } from '../utils/formatters.js';
import { TrendingUp, TrendingDown, Minus, Clock } from 'lucide-react';

export default function RecommendationCard({ result }) {
  if (!result) return null;

  const {
    action, waitDays, currentPrice, predictedPriceMin, predictedPriceMax,
    bestMarket, transportCostPerKg, expectedRealization, confidence,
    demand, weatherRisk, estimatedProfit, expectedRevenue,
    transportCostTotal, storageCostTotal, reasons, aiExplanation,
    cropConfig,
  } = result;

  const colors = actionColor(action);

  const trendIcon = predictedPriceMax > currentPrice
    ? <TrendingUp className="w-4 h-4 text-primary-500" />
    : predictedPriceMin < currentPrice
    ? <TrendingDown className="w-4 h-4 text-red-500" />
    : <Minus className="w-4 h-4 text-gray-400" />;

  return (
    <div className="space-y-5 animate-slide-up">
      {/* ── Main recommendation card ── */}
      <div className={`rounded-3xl overflow-hidden border ${colors.border} shadow-lg`}>
        {/* Header band */}
        <div className={`${colors.bg} px-6 py-5`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className={`${colors.text} opacity-80 text-xs font-semibold uppercase tracking-widest mb-1`}>
                🌾 FarmPulse AI — Market Recommendation
              </p>
              <div className="flex items-center gap-3">
                <h2 className={`${colors.text} text-3xl sm:text-4xl font-extrabold`}>
                  {action}
                </h2>
                {waitDays > 0 && (
                  <div className={`flex items-center gap-1 ${colors.text} opacity-90 text-lg font-bold`}>
                    <Clock className="w-5 h-5" />
                    {waitDays} days
                  </div>
                )}
              </div>
              {cropConfig && (
                <p className={`${colors.text} opacity-80 text-sm mt-1`}>
                  {cropConfig.icon} {cropConfig.name}
                </p>
              )}
            </div>
            {/* Confidence ring */}
            <div className="flex-shrink-0 text-center">
              <div className={`w-16 h-16 rounded-full border-4 border-white/30 flex items-center justify-center`}>
                <span className={`${colors.text} font-bold text-xl`}>{confidence}%</span>
              </div>
              <p className={`${colors.text} opacity-70 text-xs mt-1`}>confidence</p>
            </div>
          </div>
        </div>

        {/* Metrics grid */}
        <div className="bg-white px-6 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <Metric label="Current Price" value={`${formatCurrency(currentPrice)}/kg`} />
            <Metric
              label="Expected Price"
              value={`${formatCurrency(predictedPriceMin)}–${formatCurrency(predictedPriceMax)}/kg`}
              icon={trendIcon}
              highlight
            />
            <Metric label="Best Market" value={bestMarket} />
            <Metric label="Realization/kg" value={`${formatCurrency(expectedRealization)}/kg`} highlight />
            <Metric
              label="Demand"
              value={<span className={`font-semibold text-sm ${demand === 'High' ? 'text-primary-600' : demand === 'Medium' ? 'text-amber-600' : 'text-red-500'}`}>{demand}</span>}
            />
            <Metric
              label="Weather Risk"
              value={<span className={`font-semibold text-sm ${weatherRisk === 'Low' ? 'text-primary-600' : weatherRisk === 'Medium' ? 'text-amber-600' : 'text-red-500'}`}>{weatherRisk}</span>}
            />
            <Metric label="Transport/kg" value={`${formatCurrency(transportCostPerKg)}/kg`} />
            <Metric label="Est. Revenue" value={`₹${formatNumber(expectedRevenue)}`} />
            <Metric label="Est. Profit" value={`₹${formatNumber(estimatedProfit)}`} highlight />
          </div>
        </div>
      </div>

      {/* ── Why? Reasons ── */}
      {reasons?.length > 0 && (
        <div className="card">
          <h3 className="font-bold text-gray-900 text-lg mb-4">Why this recommendation?</h3>
          <div className="space-y-3">
            {reasons.map((r, i) => (
              <div key={i} className="flex items-start gap-4 bg-gray-50 rounded-2xl p-4 hover:bg-gray-100 transition-colors">
                <span className="text-2xl flex-shrink-0">{r.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{r.factor}</p>
                  <p className="text-gray-600 text-sm mt-0.5 leading-relaxed">{r.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── AI Explanation ── */}
      {aiExplanation && (
        <div className="card border-l-4 border-l-primary-500">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🤖</span>
            <h3 className="font-bold text-gray-900">AI Explanation</h3>
            <span className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full font-medium">Powered by LLM</span>
          </div>
          <div className="prose prose-sm text-gray-700 leading-relaxed whitespace-pre-line">
            {aiExplanation}
          </div>
          <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
            ⚠️ AI responses use demo market data. Not financial advice.
          </p>
        </div>
      )}

      {/* Cost breakdown */}
      <div className="card">
        <h3 className="font-bold text-gray-900 text-lg mb-4">Financial Breakdown</h3>
        <div className="space-y-2">
          <BreakdownRow label="Expected Revenue" value={`₹${formatNumber(expectedRevenue)}`} />
          <BreakdownRow label="Transport Cost" value={`- ₹${formatNumber(transportCostTotal)}`} neg />
          <BreakdownRow label="Storage Cost" value={`- ₹${formatNumber(storageCostTotal)}`} neg />
          <div className="border-t border-gray-200 pt-2 mt-2">
            <BreakdownRow label="Estimated Profit" value={`₹${formatNumber(estimatedProfit)}`} bold highlight />
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-3">* Estimates based on demo market data.</p>
      </div>
    </div>
  );
}

function Metric({ label, value, highlight, icon }) {
  return (
    <div className={`rounded-xl p-3 ${highlight ? 'bg-primary-50' : 'bg-gray-50'}`}>
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <div className="flex items-center gap-1">
        {icon}
        <p className={`font-bold text-sm ${highlight ? 'text-primary-700' : 'text-gray-900'}`}>{value}</p>
      </div>
    </div>
  );
}

function BreakdownRow({ label, value, neg, bold, highlight }) {
  return (
    <div className="flex items-center justify-between py-1">
      <span className={`text-sm ${bold ? 'font-semibold text-gray-900' : 'text-gray-600'}`}>{label}</span>
      <span className={`text-sm font-semibold ${neg ? 'text-red-500' : highlight ? 'text-primary-700' : 'text-gray-900'}`}>{value}</span>
    </div>
  );
}
