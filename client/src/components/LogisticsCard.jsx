import { Truck, MapPin, Clock, IndianRupee, Navigation, ArrowDown } from 'lucide-react';
import { formatNumber, formatCurrency } from '../utils/formatters.js';

const MARKET_LOGISTICS = {
  Hyderabad: { distanceKm: 42, travelTime: '1h 35m', via: 'NH 65' },
  Vijayawada: { distanceKm: 110, travelTime: '2h 45m', via: 'NH 16' },
  Warangal: { distanceKm: 28, travelTime: '55m', via: 'NH 163' },
  Bengaluru: { distanceKm: 580, travelTime: '9h 20m', via: 'NH 44' },
  Pune: { distanceKm: 720, travelTime: '11h 00m', via: 'NH 65' },
  Chennai: { distanceKm: 620, travelTime: '9h 50m', via: 'NH 716' },
  Mumbai: { distanceKm: 780, travelTime: '12h 30m', via: 'NH 65' },
  Nagpur: { distanceKm: 320, travelTime: '5h 10m', via: 'NH 44' },
  Kurnool: { distanceKm: 210, travelTime: '3h 30m', via: 'NH 40' },
  Nizamabad: { distanceKm: 75, travelTime: '1h 50m', via: 'NH 44' },
  Guntur: { distanceKm: 155, travelTime: '3h 00m', via: 'NH 16' },
  Nellore: { distanceKm: 280, travelTime: '4h 30m', via: 'NH 716' },
};

export default function LogisticsCard({ result, placeholder = false }) {
  if (!result && !placeholder) return null;

  if (placeholder || !result) {
    return (
      <div className="card h-full flex flex-col items-center justify-center py-12 text-center border-dashed border-2 border-gray-200 min-h-[280px]">
        <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
          <Truck className="w-7 h-7 text-gray-300" />
        </div>
        <p className="font-semibold text-gray-500 mb-1">Logistics Route</p>
        <p className="text-sm text-gray-400 max-w-xs">
          Analyze a crop to see the recommended transport route, distance, and cost estimate.
        </p>
      </div>
    );
  }

  const { bestMarket, transportCostPerKg, transportCostTotal } = result;
  const quantity = result.aiContext?.quantity || 0;
  const location = result.aiContext?.location || '';
  const logistics = MARKET_LOGISTICS[bestMarket] || { distanceKm: 50, travelTime: '1h 30m', via: 'State Highway' };

  const truckLoads = Math.ceil((quantity / 1000) / 5); // ~5t per truck

  return (
    <div className="card h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-900 text-lg">Recommended Route</h3>
        <span className="text-xs bg-primary-50 text-primary-700 font-semibold px-2.5 py-1 rounded-full">
          {logistics.distanceKm} km
        </span>
      </div>

      {/* Route visual */}
      <div className="flex flex-col items-center py-4 px-3 bg-gradient-to-b from-primary-50 to-gray-50 rounded-2xl mb-4">
        {/* Origin */}
        <div className="flex items-center gap-2 bg-white border border-primary-200 rounded-xl px-4 py-2.5 shadow-sm w-full">
          <div className="w-3 h-3 bg-primary-500 rounded-full flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-900 text-sm">Your Farm</p>
            <p className="text-xs text-gray-400">{location}</p>
          </div>
        </div>

        {/* Arrow + route info */}
        <div className="flex items-center gap-3 py-3 w-full px-2">
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="w-0.5 h-4 bg-gray-300" />
            <Truck className="w-4 h-4 text-primary-500 my-1" />
            <div className="w-0.5 h-4 bg-gray-300" />
          </div>
          <div className="bg-white border border-gray-200 rounded-xl px-3 py-2 flex-1">
            <p className="text-xs font-medium text-gray-700">via {logistics.via}</p>
            <p className="text-xs text-gray-400 mt-0.5">{logistics.distanceKm} km · {logistics.travelTime}</p>
          </div>
        </div>

        {/* Destination */}
        <div className="flex items-center gap-2 bg-primary-600 text-white rounded-xl px-4 py-2.5 shadow-sm w-full">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <div>
            <p className="font-semibold text-sm">{bestMarket} Market</p>
            <p className="text-xs text-primary-200">Best net realization</p>
          </div>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3 flex-1">
        <MetricBox
          icon={<Navigation className="w-4 h-4 text-primary-600" />}
          label="Distance"
          value={`${logistics.distanceKm} km`}
        />
        <MetricBox
          icon={<Clock className="w-4 h-4 text-primary-600" />}
          label="Travel Time"
          value={logistics.travelTime}
        />
        <MetricBox
          icon={<IndianRupee className="w-4 h-4 text-primary-600" />}
          label="Cost / kg"
          value={`${formatCurrency(transportCostPerKg)}/kg`}
        />
        <MetricBox
          icon={<Truck className="w-4 h-4 text-primary-600" />}
          label="Total Transport"
          value={`₹${formatNumber(transportCostTotal)}`}
          highlight
        />
      </div>

      {quantity > 0 && (
        <div className="mt-3 flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
          <Truck className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <p className="text-xs text-amber-700 font-medium">
            Est. {truckLoads} truck{truckLoads > 1 ? 's' : ''} needed for {Number(quantity).toLocaleString('en-IN')} kg
          </p>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
        🚚 Simulated demo values. Actual transport time and cost may vary.
      </p>
    </div>
  );
}

function MetricBox({ icon, label, value, highlight }) {
  return (
    <div className={`rounded-xl p-3 ${highlight ? 'bg-primary-50' : 'bg-gray-50'}`}>
      <div className="flex items-center gap-1.5 mb-1">
        {icon}
        <p className="text-xs text-gray-500">{label}</p>
      </div>
      <p className={`font-bold text-sm ${highlight ? 'text-primary-700' : 'text-gray-900'}`}>{value}</p>
    </div>
  );
}
