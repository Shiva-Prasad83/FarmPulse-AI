export const formatCurrency = (value, decimals = 1) => {
  if (value == null) return '—';
  return `₹${Number(value).toFixed(decimals)}`;
};

export const formatNumber = (value) => {
  if (value == null) return '—';
  return Number(value).toLocaleString('en-IN');
};

export const actionColor = (action) => {
  switch (action) {
    case 'SELL NOW':       return { bg: 'bg-primary-600', text: 'text-white', border: 'border-primary-600', light: 'bg-primary-50 text-primary-700' };
    case 'WAIT':           return { bg: 'bg-amber-500',   text: 'text-white', border: 'border-amber-500',   light: 'bg-amber-50 text-amber-700'   };
    case 'STORE':          return { bg: 'bg-blue-600',    text: 'text-white', border: 'border-blue-600',    light: 'bg-blue-50 text-blue-700'     };
    case 'FIND BETTER BUYER': return { bg: 'bg-purple-600', text: 'text-white', border: 'border-purple-600', light: 'bg-purple-50 text-purple-700' };
    default:               return { bg: 'bg-gray-600',    text: 'text-white', border: 'border-gray-600',    light: 'bg-gray-50 text-gray-700'     };
  }
};

export const riskColor = (risk) => {
  if (!risk) return 'badge-medium';
  const r = risk.toLowerCase();
  if (r === 'low')    return 'badge-high';
  if (r === 'medium') return 'badge-medium';
  return 'badge-low';
};

export const demandColor = (demand) => {
  if (!demand) return 'badge-medium';
  const d = demand.toLowerCase();
  if (d === 'high')   return 'badge-high';
  if (d === 'medium') return 'badge-medium';
  return 'badge-low';
};

export const trendIcon = (trend) => {
  if (trend === 'rising')  return '↑';
  if (trend === 'falling') return '↓';
  return '→';
};
