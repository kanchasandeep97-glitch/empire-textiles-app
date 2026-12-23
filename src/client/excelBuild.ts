import * as XLSX from 'xlsx-js-style';
import type { Ledger, PartyRow } from './api';

// ---- styles ----
const TEAL = '0F5C5A';
const border = { top: { style: 'thin', color: { rgb: 'BBBBBB' } }, bottom: { style: 'thin', color: { rgb: 'BBBBBB' } },
  left: { style: 'thin', color: { rgb: 'BBBBBB' } }, right: { style: 'thin', color: { rgb: 'BBBBBB' } } };
const S = {
  title: { font: { bold: true, sz: 14 } },
  sub: { font: { bold: true, sz: 11 } },
  note: { font: { italic: true, color: { rgb: '666666' } } },
  head: { font: { bold: true, color: { rgb: 'FFFFFF' } }, fill: { fgColor: { rgb: TEAL } }, alignment: { horizontal: 'center', vertical: 'center', wrapText: true }, border },
  text: { border, alignment: { vertical: 'top', wrapText: true } },
  num: { border, numFmt: '#,##0.00;-#,##0.00;', alignment: { horizontal: 'right', vertical: 'top' } },
  date: { border, numFmt: 'dd/mm/yy', alignment: { horizontal: 'center', vertical: 'top' } },
  totText: { font: { bold: true }, fill: { fgColor: { rgb: 'E3EFEF' } }, border },
  totNum: { font: { bold: true }, fill: { fgColor: { rgb: 'E3EFEF' } }, border, numFmt: '#,##0.00;-#,##0.00;', alignment: { horizontal: 'right' } },
};
type Cell = { v?: string | number; t?: 's' | 'n'; f?: string; s?: object; z?: string };
const c = (v: string | number | null | undefined, s: object, f?: string): Cell => {
  const style = { ...s } as Record<string, unknown>;
  const z = style.numFmt as string | undefined; delete style.numFmt;
  if (v === null || v === undefined || v === '') return { t: 's', v: '', s: style };
  return typeof v === 'number' ? { t: 'n', v, s: style, z, ...(f ? { f } : {}) } : { t: 's', v, s: style };
};
/** Excel date serial for a 'YYYY-MM-DD' text */
export function serial(iso: string): number {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000);
}
const dmy = (iso?: string) => (iso ? iso.slice(0, 10).split('-').reverse().join('/') : '');
const range = (from?: string, to?: string) => (from || to ? `${from ? dmy(from) : 'start'} to ${to ? dmy(to) : 'today'}` : 'All entries');
const letter = (i: number) => String.fromCharCode(65 + i);

function sheet(rows: Cell[][], widths: number[], headerRow: number, lastCol: number, merges: boolean): XLSX.WorkSheet {
  const ws: XLSX.WorkSheet = {};
  rows.forEach((r, ri) => r.forEach((cell, ci) => { if (cell) ws[`${letter(ci)}${ri + 1}`] = cell as XLSX.CellObject; }));
  ws['!ref'] = `A1:${letter(lastCol)}${rows.length}`;
  ws['!cols'] = widths.map(wch => ({ wch }));
  ws['!rows'] = []; ws['!rows'][headerRow] = { hpt: 30 };
  if (merges) ws['!merges'] = [0, 1, 2].map(r => ({ s: { r, c: 0 }, e: { r, c: Math.min(lastCol, 5) } }));
  ws['!autofilter'] = { ref: `A${headerRow + 1}:${letter(lastCol)}${rows.length}` };
  return ws;
}
const base64 = (ws: XLSX.WorkSheet, name: string) => {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, name);
  return XLSX.write(wb, { bookType: 'xlsx', type: 'base64' }) as string;
};

/** all accounts: opening / debit / credit / closing for the chosen dates */
export function partiesWorkbook(a: { firm: string; from?: string; to?: string; rows: PartyRow[] }): string {
  const heads = ['A/C Name', 'City', 'Mobile', 'Opening Dr', 'Opening Cr', 'Debit', 'Credit', 'Closing Dr', 'Closing Cr'];
  const rows: Cell[][] = [
    [c(a.firm, S.title)], [c(`Party Ledger  -  ${range(a.from, a.to)}`, S.sub)], [c(`${a.rows.length} accounts`, S.note)], [],
    heads.map(h => c(h, S.head)),
  ];
  const first = rows.length + 1;
  for (const p of a.rows) {
    rows.push([c(p.code, S.text), c(p.city, S.text), c(p.mobile, S.text),
      c(p.opening > 0 ? p.opening : null, S.num), c(p.opening < 0 ? -p.opening : null, S.num),
      c(p.dr || null, S.num), c(p.cr || null, S.num),
      c(p.bal > 0.004 ? p.bal : null, S.num), c(p.bal < -0.004 ? -p.bal : null, S.num)]);
  }
  const last = rows.length;
  const sum = (col: number) => {
    const L = letter(col);
    const v = rows.slice(first - 1).reduce((t, r) => t + ((r[col] as Cell)?.v as number || 0), 0);
    return c(Math.round(v * 100) / 100, S.totNum, `SUM(${L}${first}:${L}${last})`);
  };
  rows.push([c('Total', S.totText), c('', S.totText), c('', S.totText), sum(3), sum(4), sum(5), sum(6), sum(7), sum(8)]);
  const ws = sheet(rows, [38, 16, 14, 16, 16, 16, 16, 16, 16], 4, 8, true);
  ws['!autofilter'] = { ref: `A5:I${last}` };      // filter the data rows, not the total
  return base64(ws, 'Party Ledger');
}

/** one account's ledger, in the same column order as the desktop ledger */
export function ledgerWorkbook(a: { firm: string; code: string; from?: string; to?: string; ledger: Ledger; typeName: (t: string) => string }): string {
  const L = a.ledger;
  const sub = [L.party?.city1, L.party?.mobile].filter(Boolean).join('  |  ');
  const heads = ['Date', 'Bill / Chq No', 'Reference A/C', 'Debit', 'Credit', 'Balance', 'Dr/Cr', 'V.No', 'Remark', 'Transaction'];
  const rows: Cell[][] = [
    [c(a.firm, S.title)], [c(`Account Ledger  -  ${a.code}`, S.sub)], [c(`Period: ${range(a.from, a.to)}${sub ? `   ${sub}` : ''}`, S.note)], [],
    heads.map(h => c(h, S.head)),
  ];
  const dc = (b: number) => (Math.abs(b) < 0.005 ? '' : b > 0 ? 'Dr' : 'Cr');
  if (a.from) rows.push([c('', S.text), c('', S.text), c('BAL. BROUGHT FORWARD', S.text), c(null, S.num), c(null, S.num),
    c(Math.abs(L.opening), S.num), c(dc(L.opening), S.text), c('', S.text), c('', S.text), c('', S.text)]);
  for (const r of L.rows) {
    rows.push([{ ...c(serial(r.date), S.date) }, c(r.bill_no, S.text), c(r.narration, S.text), c(r.dr || null, S.num), c(r.cr || null, S.num),
      c(Math.abs(r.bal), S.num), c(dc(r.bal), S.text), c(r.type === '00' ? null : r.vno, { ...S.text, alignment: { horizontal: 'right', vertical: 'top' } }),
      c(r.remark, S.text), c(a.typeName(r.type), S.text)]);
  }
  const first = (a.from ? 7 : 6), last = rows.length;
  const tot = (col: number, v: number) => c(Math.round(v * 100) / 100, S.totNum, last >= first ? `SUM(${letter(col)}${first}:${letter(col)}${last})` : undefined);
  rows.push([c('Total', S.totText), c('', S.totText), c('', S.totText), tot(3, L.total_dr), tot(4, L.total_cr), c('', S.totText), c('', S.totText), c('', S.totText), c('', S.totText), c('', S.totText)]);
  rows.push([c('Closing balance', S.totText), c('', S.totText), c('', S.totText), c('', S.totText), c('', S.totText),
    c(Math.abs(L.closing), S.totNum), c(dc(L.closing), S.totText), c('', S.totText), c('', S.totText), c('', S.totText)]);
  const ws = sheet(rows, [11, 16, 28, 15, 15, 16, 7, 9, 38, 24], 4, 9, true);
  ws['!autofilter'] = { ref: `A5:J${last}` };
  return base64(ws, 'Ledger');
}
