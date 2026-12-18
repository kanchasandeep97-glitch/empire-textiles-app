import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import qrcode from 'qrcode-generator';
import { Bill, Firm, Item, Party } from './api';

export const titleOf = (b: Bill) => (b.type === 'S1' ? 'Tax Invoice' : b.type_name || 'Bill');
// S... series are sales, P... series are purchases
export const sideOf = (type: string) => (type.toUpperCase().startsWith('P') ? 'P' : 'S');
// financial year, April to March
export const fyOf = (d: string) => { const y = +d.slice(0, 4), start = +d.slice(5, 7) >= 4 ? y : y - 1; return `${start}-${String(start + 1).slice(2)}`; };
export const money = (n: number) => '₹' + Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 });
export const day = (d: string) => (d ? d.split('-').reverse().join('-') : '');
export const taxLines = (b: Bill): [string, number][] => {
  const lines: [string, number][] = [['Gross', b.gross]];
  if (b.tax2) lines.push([`CGST ${b.tax1_rate}%`, b.tax1], [`SGST ${b.tax2_rate}%`, b.tax2]);
  else if (b.tax1) lines.push([`IGST ${b.tax1_rate}%`, b.tax1]);
  const other = b.amount - b.gross - b.tax1 - b.tax2;
  if (Math.abs(other) >= 0.01) lines.push(['Other / round off', other]);
  return lines;
};
const esc = (v: unknown) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');

export async function shareInvoice(b: Bill, items: Item[], firm?: Firm, party?: Party) {
  let qr = '';
  if (b.qr) {
    const q = qrcode(0, 'L');
    q.addData(b.qr);
    q.make();
    qr = `<div style="width:160px">${q.createSvgTag({ scalable: true })}</div>`;
  }
  const rows = items.map((i, n) => `<tr><td>${n + 1}</td><td>${esc(i.quality)}</td><td>${esc(i.hsn)}</td><td>${i.pcs}</td><td>${i.mts}</td><td>${i.rate} ${esc(i.unit)}</td><td class="r">${money(i.amount)}</td></tr>`).join('');
  const html = `<html><head><meta charset="utf-8"><style>body{font:12px sans-serif;margin:24px}h2,h3{margin:4px 0;text-align:center}table{width:100%;border-collapse:collapse;margin-top:12px}td,th{border:1px solid #999;padding:5px;text-align:left}.r{text-align:right}.c{text-align:center}</style></head><body>
<h2>${esc(firm?.name)}</h2><div class="c">${esc(firm?.address)}<br>GSTIN: ${esc(firm?.gstin)} · PAN: ${esc(firm?.pan)}</div>
<h3>${esc(titleOf(b))}</h3>
<table><tr><td><b>${esc(party?.name)}</b><br>${esc(party?.address)} ${esc(party?.city)}<br>GSTIN: ${esc(party?.gstin)}</td>
<td>No: <b>${esc(b.bill_no)}</b><br>Date: ${day(b.bill_date)}<br>Transport: ${esc(b.transport)}<br>LR No: ${esc(b.lr_no)}<br>Place: ${esc(b.place)}</td></tr></table>
<table><tr><th>#</th><th>Quality</th><th>HSN</th><th>Pcs</th><th>Mts</th><th>Rate</th><th class="r">Amount</th></tr>${rows}</table>
<table>${taxLines(b).map(([l, v]) => `<tr><td class="r">${l}</td><td class="r" style="width:130px">${money(v)}</td></tr>`).join('')}<tr><th class="r">Total</th><th class="r">${money(b.amount)}</th></tr></table>
${b.irn ? `<p style="word-break:break-all">IRN: ${esc(b.irn)}<br>Ack No: ${esc(b.ack_no)}</p>` : ''}${qr}</body></html>`;
  const { uri } = await Print.printToFileAsync({ html });
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf' });
}
