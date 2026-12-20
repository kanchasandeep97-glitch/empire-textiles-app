import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import qrcode from 'qrcode-generator';
import { BillDetail } from './api';
import { dmy, inr, qty } from './format';

const esc = (v: unknown) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
const num = (v: unknown) => Number(v ?? 0) || 0;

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
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: 'Share bill' });
}
