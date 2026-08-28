import { useState } from 'react';
import { Loader2, Zap, FlaskConical } from 'lucide-react';

const CROP_GROUPS = [
  {
    label: 'Vegetables', crops: [
      { value: 'Tomato', icon: '🍅' },
      { value: 'Onion', icon: '🧅' },
      { value: 'Potato', icon: '🥔' },
      { value: 'Brinjal', icon: '🍆' },
      { value: 'Chilli', icon: '🌶' },
      { value: 'Cabbage', icon: '🥬' },
      { value: 'Cauliflower', icon: '🥦' },
    ]
  },
  {
    label: 'Grains', crops: [
      { value: 'Rice', icon: '🌾' },
      { value: 'Wheat', icon: '🌾' },
      { value: 'Maize', icon: '🌽' },
      { value: 'Sorghum', icon: '🌾' },
    ]
  },
  {
    label: 'Cash Crops / Others', crops: [
      { value: 'Cotton', icon: '🌿' },
      { value: 'Sugarcane', icon: '🎋' },
      { value: 'Turmeric', icon: '🟡' },
      { value: 'Groundnut', icon: '🥜' },
    ]
  },
];

const ALL_CROPS = CROP_GROUPS.flatMap(g => g.crops);

const LOCATIONS = [
  'Hyderabad', 'Vijayawada', 'Warangal', 'Bengaluru', 'Pune',
  'Chennai', 'Mumbai', 'Nagpur', 'Kurnool', 'Nizamabad', 'Guntur', 'Nellore',
];

const QUALITIES = ['Premium', 'Grade A', 'Grade B', 'Standard'];
const STORAGE = ['No storage', '1-3 days', '4-7 days', 'More than 7 days'];

const DEMO = {
  crop: 'Tomato', quantity: '4200', location: 'Hyderabad',
  quality: 'Grade A',
  harvestDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
  storageAvailability: '1-3 days',
};

const EMPTY = {
  crop: 'Tomato', quantity: '', location: 'Hyderabad',
  quality: 'Grade A', harvestDate: '', storageAvailability: '1-3 days',
};

export default function CropForm({ onSubmit, loading }) {
  const [form, setForm] = useState(EMPTY);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const loadDemo = () => setForm(DEMO);
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

  const selectedCrop = ALL_CROPS.find(c => c.value === form.crop);

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Tell us about your crop</h2>
          <p className="text-sm text-gray-500 mt-0.5">Fill in the details to get your AI recommendation.</p>
        </div>
        <button
          type="button"
          onClick={loadDemo}
          className="flex items-center gap-1.5 text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 px-3 py-2 rounded-xl hover:bg-amber-100 transition-colors whitespace-nowrap"
        >
          <FlaskConical className="w-3.5 h-3.5" /> Load Demo
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Crop selector — visual cards */}
        <div className="mb-5">
          <label className="label">Select Crop *</label>
          <div className="space-y-3">
            {CROP_GROUPS.map(group => (
              <div key={group.label}>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{group.label}</p>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {group.crops.map(c => (
                    <button
                      type="button"
                      key={c.value}
                      onClick={() => setForm(f => ({ ...f, crop: c.value }))}
                      className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl border-2 transition-all text-center cursor-pointer
                        ${form.crop === c.value
                          ? 'border-primary-500 bg-primary-50 shadow-sm'
                          : 'border-gray-100 bg-gray-50 hover:border-gray-300 hover:bg-white'}`}
                    >
                      <span className="text-xl leading-none mb-1">{c.icon}</span>
                      <span className={`text-xs font-medium leading-tight ${form.crop === c.value ? 'text-primary-700' : 'text-gray-600'}`}>
                        {c.value}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fields grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Quantity */}
          <div>
            <label className="label">Quantity (kg) *</label>
            <input
              className="input"
              type="number"
              min="1"
              placeholder="e.g. 4200"
              value={form.quantity}
              onChange={set('quantity')}
              required
            />
          </div>

          {/* Quality */}
          <div>
            <label className="label">Crop Quality *</label>
            <select className="input" value={form.quality} onChange={set('quality')} required>
              {QUALITIES.map(q => <option key={q}>{q}</option>)}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="label">Your Location *</label>
            <select className="input" value={form.location} onChange={set('location')} required>
              {LOCATIONS.map(l => <option key={l}>{l}</option>)}
            </select>
          </div>

          {/* Storage */}
          <div>
            <label className="label">Storage Available *</label>
            <select className="input" value={form.storageAvailability} onChange={set('storageAvailability')} required>
              {STORAGE.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          {/* Harvest Date — full width */}
          <div className="col-span-2">
            <label className="label">Harvest Date</label>
            <input className="input" type="date" value={form.harvestDate} onChange={set('harvestDate')} />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full flex items-center justify-center gap-2 mt-5 py-3.5 text-base"
        >
          {loading ? (
            <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing market conditions…</>
          ) : (
            <><Zap className="w-5 h-5" /> Analyze My Crop</>
          )}
        </button>
      </form>
    </div>
  );
}
