import * as FS from 'expo-file-system/legacy';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import qrcode from 'qrcode-generator';
import { BillDetail, Ledger } from './api';
import { dmy, drcr, inr, qty } from './format';

const esc = (v: unknown) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
const num = (v: unknown) => Number(v ?? 0) || 0;


/** gives the PDF a readable name (this is the name WhatsApp shows), falls back to the temporary name */
async function named(uri: string, name: string): Promise<string> {
  try {
    const clean = name.replace(/[^\w\- .()]+/g, '').trim().replace(/\s+/g, ' ').slice(0, 80) || 'Document';
    const to = `${FS.cacheDirectory}${clean}.pdf`;
    await FS.deleteAsync(to, { idempotent: true });
    await FS.copyAsync({ from: uri, to });
    return to;
  } catch { return uri; }
}

/** the money lines of a bill, in the order they are shown (zero lines are left out) */
export function totalsOf(b: Record<string, any>): [string, number][] {
  const lines: [string, number][] = [];
  const gross = num(b.grossamt), vat = num(b.vatamt), add = num(b.add_vatamt), total = num(b.billamt);
  lines.push(['Gross amount', gross]);
  if (num(b.discamt)) lines.push(['Discount', -num(b.discamt)]);
  if (num(b.freight)) lines.push(['Freight', num(b.freight)]);
  if (add) lines.push([`CGST ${qty(num(b.vatrate))}%`, vat], [`SGST ${qty(num(b.add_vatrate))}%`, add]);
  else if (vat) lines.push([`IGST ${qty(num(b.vatrate))}%`, vat]);
  const other = total - gross - vat - add + num(b.discamt) - num(b.freight);
  if (Math.abs(other) >= 0.01) lines.push(['Other / round off', other]);
  return lines;
}

export async function shareBillPdf(d: BillDetail, title: string) {
  const b = d.bill, firm = d.firm ?? {}, party = d.party ?? {}, e = d.einv;
  const qrText = e ? [1, 2, 3, 4, 5, 6].map(i => e[`qrcode${i}`] ?? '').join('') : '';
  let qr = '';
  if (qrText) {
    const q = qrcode(0, 'L'); q.addData(qrText); q.make();
    qr = `<div style="width:150px;margin-top:10px">${q.createSvgTag({ scalable: true })}</div>`;
  }
  const rows = d.items.map((i, n) => `<tr><td>${n + 1}</td><td>${esc(i.qual)}</td><td>${esc(i.hsn_code)}</td><td class="r">${qty(num(i.pcs))}</td>
    <td class="r">${qty(num(i.mts))}</td><td class="r">${inr(num(i.rate))} ${esc(i.unit)}</td><td class="r">${inr(num(i.amt))}</td></tr>`).join('');
  const tl = totalsOf(b).map(([l, v]) => `<tr><td class="r">${esc(l)}</td><td class="r" style="width:130px">${inr(v)}</td></tr>`).join('');
  const firmAddr = [firm.address1, firm.address2, firm.city1].filter((x: string) => x && x !== '-').join(', ');
  const partyAddr = [party.address1, party.address2, party.city1].filter(Boolean).join(', ');
  const html = `<html><head><meta charset="utf-8"><style>
    body{font:12px sans-serif;margin:24px;color:#111}h2,h3{margin:4px 0;text-align:center}table{width:100%;border-collapse:collapse;margin-top:10px}
    td,th{border:1px solid #999;padding:5px;vertical-align:top}th{background:#eee}.r{text-align:right}.c{text-align:center}</style></head><body>
    <h2>${esc(firm.firm)}</h2><div class="c">${esc(firmAddr)}${firm.company_gstin ? `<br>GSTIN: ${esc(firm.company_gstin)}` : ''}${firm.panno ? ` · PAN: ${esc(firm.panno)}` : ''}</div>
    <h3>${esc(title)}</h3>
    <table><tr><td><b>${esc(b.code)}</b><br>${esc(partyAddr)}${party.gstin ? `<br>GSTIN: ${esc(party.gstin)}` : ''}</td>
    <td>Bill no: <b>${esc(b.bill ?? b.vno)}</b><br>Voucher: ${esc(b.type)}-${esc(b.vno)}<br>Date: ${dmy(b.date)}${b.challan ? `<br>Challan: ${esc(b.challan)}` : ''}${b.place ? `<br>Place: ${esc(b.place)}` : ''}</td></tr></table>
    <table><tr><th>#</th><th>Quality</th><th>HSN</th><th>Pcs</th><th>Mts</th><th>Rate</th><th>Amount</th></tr>${rows}</table>
    <table>${tl}<tr><th class="r">Total</th><th class="r">${inr(num(b.billamt))}</th></tr></table>
    ${e?.irn ? `<p style="word-break:break-all">IRN: ${esc(e.irn)}<br>Ack No: ${esc(e.ack_no)}${e.ack_date ? ` · Ack Date: ${esc(e.ack_date)}` : ''}</p>` : ''}${qr}
    </body></html>`;
  const { uri } = await Print.printToFileAsync({ html });
  const file = await named(uri, `${title} ${b.bill || b.vno} - ${b.code ?? ''}`);
  await Sharing.shareAsync(file, { mimeType: 'application/pdf', dialogTitle: 'Share bill' });
}

export async function shareLedgerPdf(a: { firm: string; code: string; ledger: Ledger; periodLabel: string; from?: string; to?: string; typeName: (t: string) => string }) {
  const L = a.ledger, party = L.party ?? {};
  const range = a.from || a.to ? `${a.from ? dmy(a.from) : 'start'} to ${a.to ? dmy(a.to) : 'today'}` : 'All entries';
  const addr = [party.address1, party.address2, party.city1].filter(Boolean).join(', ');
  const side = (v: number) => (v ? inr(v) : '');
  const rows = L.rows.map(r => `<tr><td>${dmy(r.date)}</td><td>${esc(a.typeName(r.type))}${r.type === '00' ? '' : ' ' + esc(r.vno)}${r.bill_no ? ` &middot; Bill ${esc(r.bill_no)}` : ''}${r.narration ? `<br><span class="m">${esc(r.narration)}</span>` : ''}${r.remark ? `<br><span class="m">${esc(r.remark)}</span>` : ''}</td>
    <td class="r">${side(r.dr)}</td><td class="r">${side(r.cr)}</td><td class="r">${esc(drcr(r.bal))}</td></tr>`).join('');
  const opening = a.from ? `<tr><td></td><td><b>Opening balance</b></td><td></td><td></td><td class="r"><b>${esc(drcr(L.opening))}</b></td></tr>` : '';
  const html = `<html><head><meta charset="utf-8"><style>
    body{font:11px sans-serif;margin:22px;color:#111}h2,h3{margin:3px 0;text-align:center}table{width:100%;border-collapse:collapse;margin-top:10px}
    td,th{border:1px solid #999;padding:4px;vertical-align:top}th{background:#eee}.r{text-align:right;white-space:nowrap}.m{color:#555}</style></head><body>
    <h2>${esc(a.firm)}</h2><h3>Account Statement</h3>
    <table><tr><td><b>${esc(a.code)}</b><br>${esc(addr)}${party.mobile ? `<br>Mobile: ${esc(party.mobile)}` : ''}</td><td>Period: ${esc(range)}<br>Closing balance: <b>${esc(drcr(L.closing))}</b></td></tr></table>
    <table><tr><th>Date</th><th>Particulars</th><th>Debit</th><th>Credit</th><th>Balance</th></tr>${opening}${rows}
    <tr><td></td><td class="r"><b>Total</b></td><td class="r"><b>${inr(L.total_dr)}</b></td><td class="r"><b>${inr(L.total_cr)}</b></td><td></td></tr>
    <tr><td></td><td class="r"><b>Closing balance</b></td><td></td><td></td><td class="r"><b>${esc(drcr(L.closing))}</b></td></tr></table>
    ${L.truncated ? '<p>Only the first 5000 entries are shown. Choose a shorter period for the rest.</p>' : ''}</body></html>`;
  const { uri } = await Print.printToFileAsync({ html });
  const file = await named(uri, `Statement ${a.code}`);
  await Sharing.shareAsync(file, { mimeType: 'application/pdf', dialogTitle: 'Share statement' });
}
