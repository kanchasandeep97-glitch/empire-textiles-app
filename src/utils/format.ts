/**
 * Formats a number in the Indian numbering system (e.g. 5840200 -> "₹58,40,200").
 */
export function formatINR(amount: number, decimals = 0): string {
  const isNeg = amount < 0;
  const abs = Math.abs(amount);
  const fixed = abs.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');

  let result = '';
  if (intPart.length <= 3) {
    result = intPart;
  } else {
    const lastThree = intPart.slice(-3);
    const rest = intPart.slice(0, -3);
    const formattedRest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
    result = `${formattedRest},${lastThree}`;
  }

  const withDec = decimals > 0 ? `${result}.${decPart}` : result;
  return `${isNeg ? '− ' : ''}₹${withDec}`;
}

export function formatINRShort(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2).replace(/\.?0+$/, '')}Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1).replace(/\.0$/, '')}L`;
  }
  return formatINR(amount);
}
