/**
 * Format a number as Rwandan Francs (RWF)
 * e.g. 101500000 → "101,500,000 Frw"
 */
export const formatRWF = (amount) => {
  if (amount === null || amount === undefined || isNaN(amount)) return '0 Frw';
  return `${Number(amount).toLocaleString('en-RW', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })} Frw`;
};

/**
 * Compact format for large numbers on stat cards
 * e.g. 101500000 → "101.5M Frw"
 */
export const formatRWFCompact = (amount) => {
  if (!amount || isNaN(amount)) return '0 Frw';
  const n = Number(amount);
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B Frw`;
  if (n >= 1_000_000)     return `${(n / 1_000_000).toFixed(1)}M Frw`;
  if (n >= 1_000)         return `${(n / 1_000).toFixed(1)}K Frw`;
  return `${n.toLocaleString()} Frw`;
};
