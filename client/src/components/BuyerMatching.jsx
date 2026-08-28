import { useState, useEffect } from 'react';
import { cropsAPI } from '../services/api.js';
import { ShieldCheck, Star, MapPin, Package, Phone, Loader2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatters.js';

export default function BuyerMatching({ crop, quantity, quality }) {
  const [buyers, setBuyers]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [searched, setSearched] = useState(false);

  const findBuyers = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await cropsAPI.buyers({ crop, quantity, quality });
      setBuyers(res.data.buyers || []);
      setSearched(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (crop) findBuyers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [crop, quantity, quality]);

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="font-bold text-gray-900 text-lg">Buyer Matching</h3>
          <p className="text-sm text-gray-500 mt-0.5">Ranked by offered price, distance, and rating.</p>
        </div>
        <button onClick={findBuyers} disabled={loading} className="flex items-center gap-1.5 btn-secondary text-sm py-2">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          Find Best Buyer
        </button>
      </div>

      {error && <p className="text-sm text-red-500 mb-4">{error}</p>}

      {loading && !searched ? (
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
        </div>
      ) : buyers.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <Package className="w-10 h-10 mx-auto mb-2 opacity-30" />
          <p className="text-sm">No buyers found for your selection.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {buyers.map((b, i) => (
            <div key={b.id} className={`rounded-2xl border p-4 ${i === 0 ? 'border-primary-200 bg-primary-50/60' : 'border-gray-100 bg-gray-50'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-gray-900 text-sm">{b.name}</p>
                    {b.verified && (
                      <span className="flex items-center gap-0.5 text-xs text-primary-600 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" /> Verified
                      </span>
                    )}
                    {i === 0 && (
                      <span className="text-xs font-semibold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                        Best Match
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" /> {b.location} · {b.distanceKm} km
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-lg font-bold text-gray-900">
                    {formatCurrency(b.offeredPrice)}<span className="text-xs font-normal text-gray-500">/kg</span>
                  </p>
                  <div className="flex items-center justify-end gap-0.5 mt-0.5">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-xs text-gray-500">{b.rating}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-3 text-xs text-gray-600">
                <div>
                  <p className="text-gray-400">Crops</p>
                  <p className="font-medium">{b.crops.join(', ')}</p>
                </div>
                <div>
                  <p className="text-gray-400">Qty Range</p>
                  <p className="font-medium">{(b.minQuantityKg / 1000).toFixed(1)}–{(b.maxQuantityKg / 1000).toFixed(0)}t</p>
                </div>
                <div>
                  <p className="text-gray-400">Quality</p>
                  <p className="font-medium">{b.qualityRequired.slice(0, 2).join(', ')}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200/70">
                <a href={`tel:${b.contact}`} className="flex items-center gap-1.5 text-xs text-primary-600 font-medium hover:underline">
                  <Phone className="w-3.5 h-3.5" /> {b.contact}
                </a>
                <button className="text-xs font-semibold text-primary-700 bg-primary-100 hover:bg-primary-200 px-3 py-1.5 rounded-lg transition-colors">
                  View Buyer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-gray-400 mt-4">* Demo buyer data. Contact details are simulated.</p>
    </div>
  );
}
