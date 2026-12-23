import * as SecureStore from 'expo-secure-store';
import { SUPABASE_KEY, SUPABASE_URL } from './config';

// ---------- types (shapes returned by the cloud functions) ----------
export type Firm = { cno: number; firm: string; city: string | null };
export type Overview = {
  me: { client_no: number; company_name: string; client_name: string; username: string; license_expires_at: string | null; days_left: number };
  firms: Firm[];
  series: Record<string, string>;
  synced_at: string | null;
};
export type BillRow = { type: string; vno: number; date: string; party: string | null; bill: string | null; challan: string | null;
  amount: number; mts: number | null; pcs: number | null; paid: string | null; place: string | null };
export type BillsPage = { total: number; amount: number; rows: BillRow[] };
export type Rec = Record<string, any>;
export type BillDetail = { bill: Rec; items: Rec[]; einv: Rec | null; party: Rec | null; firm: Rec | null };
export type PartyRow = { code: string; city: string | null; mobile: string | null; opening: number; dr: number; cr: number; bal: number };
export type PartiesPage = { total: number; receivable: number; payable: number; total_opening: number; total_dr: number; total_cr: number; rows: PartyRow[] };
export type LedgerRow = { date: string; type: string; vno: number; narration: string | null; dr: number; cr: number; bal: number; bill_no: string | null; remark: string | null };
export type Ledger = { opening: number; closing: number; total_dr: number; total_cr: number; count: number; truncated: boolean; party: Rec | null; rows: LedgerRow[] };
export type BankRow = { type: string; vno: number; date: string; bank: string | null; party: string | null; amount: number; narration: string | null };
export type BankPage = { total: number; receipts: number; payments: number; banks: string[]; rows: BankRow[] };
export type MillRow = { date: string; type: string; vno: number; mill: string | null; lot: string | null; quality: string | null; process: string | null;
  rec_mts: number | null; rec_pcs: number | null; wmts: number | null; jobrate: number | null; rate: number | null; cardno: string | null; despno: string | null; seconds: number | null };
export type MillPage = { total: number; rec_mts: number; rec_pcs: number; rows: MillRow[] };

// ---------- plumbing ----------
export class ApiError extends Error {
  constructor(public code: 'network' | 'invalid_credentials' | 'locked' | 'inactive' | 'expired' | 'unauthorized' | 'server', message: string) { super(message); }
}
const MESSAGES = {
  network: 'No internet connection. Please check your network and try again.',
  invalid_credentials: 'Wrong username or password.',
  locked: 'Too many wrong attempts. Please try again in 15 minutes.',
  inactive: 'Your account is inactive. Please contact your service provider.',
  expired: 'Your licence has expired. Please contact your service provider.',
  unauthorized: 'Your session has ended. Please sign in again.',
} as const;

const TOKEN_KEY = 'empire_token';
let token: string | null = null;
let authLost: ((e: ApiError) => void) | null = null;
export const onAuthLost = (f: (e: ApiError) => void) => { authLost = f; };

export async function restoreSession(): Promise<boolean> {
  try { token = await SecureStore.getItemAsync(TOKEN_KEY); } catch { token = null; }
  return !!token;
}
async function setToken(t: string | null) {
  token = t;
  try { t ? await SecureStore.setItemAsync(TOKEN_KEY, t) : await SecureStore.deleteItemAsync(TOKEN_KEY); } catch { /* ignore */ }
}

async function call<T>(fn: string, body: Record<string, unknown>, auth = true): Promise<T> {
  let r: Response;
  try {
    r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(auth ? { p_token: token, ...body } : body),
    });
  } catch { throw new ApiError('network', MESSAGES.network); }
  const text = await r.text();
  let j: any = null;
  try { j = text ? JSON.parse(text) : null; } catch { j = null; }
  if (!r.ok) {
    const m = String(j?.message ?? '');
    if (r.status === 401 || r.status === 403) {
      const code = /expired/.test(m) ? 'expired' : /inactive/.test(m) ? 'inactive' : 'unauthorized';
      await setToken(null);
      const err = new ApiError(code, MESSAGES[code]);
      authLost?.(err);
      throw err;
    }
    throw new ApiError('server', m ? `Something went wrong (${m}).` : `Server error (${r.status}). Please try again.`);
  }
  return j as T;
}

// ---------- calls ----------
export async function signIn(username: string, password: string): Promise<void> {
  const r = await call<{ ok: boolean; token?: string; error?: keyof typeof MESSAGES }>(
    'app_client_login', { p_username: username, p_password: password }, false);
  if (!r.ok || !r.token) {
    const code = (r.error && r.error in MESSAGES ? r.error : 'invalid_credentials') as ApiError['code'];
    throw new ApiError(code, MESSAGES[code as keyof typeof MESSAGES]);
  }
  await setToken(r.token);
}
export async function signOut(): Promise<void> {
  const t = token;
  await setToken(null);
  if (t) { try { await call('app_logout', { p_token: t }, false); } catch { /* ignore */ } }
}

export const api = {
  overview: () => call<Overview>('app_client_overview', {}),
  bills: (a: { cno: number; types: string[]; from?: string; to?: string; search?: string; offset?: number; limit?: number }) =>
    call<BillsPage>('app_client_bills', { p_cno: a.cno, p_types: a.types, p_from: a.from ?? null, p_to: a.to ?? null,
      p_search: a.search || null, p_offset: a.offset ?? 0, p_limit: a.limit ?? 50 }),
  billDetail: (cno: number, type: string, vno: number) => call<BillDetail>('app_client_bill_detail', { p_cno: cno, p_type: type, p_vno: vno }),
  parties: (a: { cno: number; kind: 'all' | 'dr' | 'cr'; partiesOnly: boolean; sort: 'name' | 'amount'; search?: string; from?: string; to?: string; offset?: number; limit?: number }) =>
    call<PartiesPage>('app_client_parties', { p_cno: a.cno, p_kind: a.kind, p_parties_only: a.partiesOnly, p_sort: a.sort,
      p_search: a.search || null, p_from: a.from ?? null, p_upto: a.to ?? null, p_offset: a.offset ?? 0, p_limit: a.limit ?? 100 }),
  ledger: (cno: number, code: string, from?: string, to?: string) =>
    call<Ledger>('app_client_ledger', { p_cno: cno, p_code: code, p_from: from ?? null, p_to: to ?? null }),
  bank: (a: { cno: number; kind?: 'B1' | 'B2'; bank?: string; from?: string; to?: string; search?: string; offset?: number; limit?: number }) =>
    call<BankPage>('app_client_bank', { p_cno: a.cno, p_kind: a.kind ?? null, p_bank: a.bank ?? null, p_from: a.from ?? null, p_to: a.to ?? null,
      p_search: a.search || null, p_offset: a.offset ?? 0, p_limit: a.limit ?? 50 }),
  mill: (a: { cno: number; from?: string; to?: string; search?: string; offset?: number; limit?: number }) =>
    call<MillPage>('app_client_mill', { p_cno: a.cno, p_from: a.from ?? null, p_to: a.to ?? null, p_search: a.search || null,
      p_offset: a.offset ?? 0, p_limit: a.limit ?? 50 }),
};
export const errText = (e: unknown) => (e instanceof Error ? e.message : 'Something went wrong.');
