const URL_ = 'https://opkatryymyfoftaemchd.supabase.co';
const KEY = 'sb_publishable_tTGMNzqz-KMXhlsBlYPrTQ_tAaVduOf'; // public key; database rules protect the data

export type Bill = {
  cno: number; type: string; vno: number; party_code: string; bill_no: string; bill_date: string;
  amount: number; gross: number; tax1_rate: number; tax1: number; tax2_rate: number; tax2: number;
  transport: string | null; lr_no: string | null; place: string | null;
  irn: string | null; type_name: string | null; ack_no: string | null; qr: string | null;
};
export type Item = { srno: number; quality: string; hsn: string; pcs: number; mts: number; rate: number; unit: string; amount: number };
export type Firm = { cno: number; name: string; address: string; mobile: string; gstin: string; pan: string };
export type Party = { code: string; name: string; address: string; city: string; gstin: string };

export async function login(id: string, password: string): Promise<string> {
  const r = await fetch(`${URL_}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: `${id.trim().toLowerCase()}@party.local`, password }),
  });
  if (!r.ok) throw new Error(r.status === 400 ? 'Wrong login ID or password.' : 'Could not sign in. Try again.');
  return (await r.json()).access_token;
}

export async function get<T>(token: string, query: string): Promise<T[]> {
  const all: T[] = [];
  for (let offset = 0; ; offset += 1000) {
    const r = await fetch(`${URL_}/rest/v1/${query}&limit=1000&offset=${offset}`, {
      headers: { apikey: KEY, Authorization: `Bearer ${token}` },
    });
    if (!r.ok) throw new Error(r.status === 401 ? 'Session expired. Sign in again.' : 'Could not load data.');
    const rows: T[] = await r.json();
    all.push(...rows);
    if (rows.length < 1000) return all;
  }
}
