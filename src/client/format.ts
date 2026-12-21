// Indian digit grouping: 12,34,567.89
export function inr(n: number | null | undefined, decimals = 2): string {
  const v = Number(n ?? 0);
  const neg = v < 0 && Math.abs(v) >= Math.pow(10, -decimals) / 2;
  const [i, f] = Math.abs(v).toFixed(decimals).split('.');
  let x = i;
  if (x.length > 3) x = x.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + x.slice(-3);
  return (neg ? '-' : '') + x + (f ? '.' + f : '');
}
export const money = (n: number | null | undefined) => '₹' + inr(n);
/** balance with Dr / Cr suffix (Dr = debit balance = they owe us) */
export const drcr = (bal: number) => (Math.abs(bal) < 0.005 ? '₹0.00' : `₹${inr(Math.abs(bal))} ${bal > 0 ? 'Dr' : 'Cr'}`);
/** meters / pieces: no trailing zeros */
export const qty = (n: number | null | undefined) => (n == null ? '' : inr(n, 2).replace(/\.?0+$/, ''));
export const dmy = (iso: string | null | undefined) => (iso ? iso.slice(0, 10).split('-').reverse().join('-') : '');
export const when = (iso: string | null | undefined) => {
  if (!iso) return 'never';
  const d = new Date(iso);
  const p = (x: number) => String(x).padStart(2, '0');
  return `${p(d.getDate())}-${p(d.getMonth() + 1)}-${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

export type Period = { key: string; label: string; from?: string; to?: string };
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function periods(now = new Date()): Period[] {
  const y = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;   // financial year starts in April
  return [
    { key: 'fy', label: `This year ${y}-${String(y + 1).slice(2)}`, from: `${y}-04-01`, to: `${y + 1}-03-31` },
    { key: 'q1', label: 'Q1 Apr-Jun', from: `${y}-04-01`, to: `${y}-06-30` },
    { key: 'q2', label: 'Q2 Jul-Sep', from: `${y}-07-01`, to: `${y}-09-30` },
    { key: 'q3', label: 'Q3 Oct-Dec', from: `${y}-10-01`, to: `${y}-12-31` },
    { key: 'q4', label: 'Q4 Jan-Mar', from: `${y + 1}-01-01`, to: `${y + 1}-03-31` },
    { key: 'month', label: 'This month', from: iso(new Date(now.getFullYear(), now.getMonth(), 1)), to: iso(new Date(now.getFullYear(), now.getMonth() + 1, 0)) },
    { key: 'all', label: 'All time' },
  ];
}
