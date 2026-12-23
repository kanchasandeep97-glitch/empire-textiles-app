import * as FS from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { api, Ledger, PartyRow } from './api';
import { ledgerWorkbook, partiesWorkbook } from './excelBuild';

const MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

async function saveAndShare(base64: string, name: string) {
  const clean = name.replace(/[^\w\- .()]+/g, '').trim().replace(/\s+/g, ' ').slice(0, 90) || 'Report';
  const path = `${FS.cacheDirectory}${clean}.xlsx`;
  await FS.writeAsStringAsync(path, base64, { encoding: FS.EncodingType.Base64 });
  await Sharing.shareAsync(path, { mimeType: MIME, dialogTitle: 'Download Excel', UTI: 'org.openxmlformats.spreadsheetml.sheet' });
}
const d = (iso?: string) => (iso ? iso.split('-').reverse().join('-') : 'all');

/** every account for the chosen dates (not just the page on screen) */
export async function downloadPartiesExcel(a: { cno: number; firm: string; search?: string; from?: string; to?: string }) {
  const rows: PartyRow[] = [];
  for (let offset = 0; ; offset += 300) {
    const r = await api.parties({ cno: a.cno, kind: 'all', partiesOnly: false, sort: 'name', search: a.search, from: a.from, to: a.to, offset, limit: 300 });
    rows.push(...r.rows);
    if (!r.rows.length || rows.length >= r.total) break;
  }
  await saveAndShare(partiesWorkbook({ firm: a.firm, from: a.from, to: a.to, rows }), `Party Ledger ${a.firm} ${d(a.from)} to ${d(a.to)}`);
  return rows.length;
}

export async function downloadLedgerExcel(a: { firm: string; code: string; from?: string; to?: string; ledger: Ledger; typeName: (t: string) => string }) {
  await saveAndShare(ledgerWorkbook(a), `Ledger ${a.code} ${d(a.from)} to ${d(a.to)}`);
}
