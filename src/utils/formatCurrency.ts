export const formatCurrency = (amount: number, symbol = '₹') => {
  const abs = Math.abs(amount);
  const formatted = abs.toLocaleString(undefined, { maximumFractionDigits: 0 });
  return `${amount < 0 ? '-' : ''}${symbol}${formatted}`;
};
