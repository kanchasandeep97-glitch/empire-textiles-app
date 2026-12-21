import app from '../../app.json';

/** shown on the home and sign-in screens, so you can see which version is installed */
export const APP_VERSION = `${app.expo.version} (build ${(app.expo as { android?: { versionCode?: number } }).android?.versionCode ?? 1})`;

// Public connection details (safe to ship in the app: all data is protected by the server's rules)
export const SUPABASE_URL = 'https://opkatryymyfoftaemchd.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_tTGMNzqz-KMXhlsBlYPrTQ_tAaVduOf';

// Voucher types that count as "sales" (series codes from the accounting software)
export const SALES_GROUPS: { key: string; label: string; types: string[] }[] = [
  { key: 'all', label: 'All sales', types: ['S1', 'S7', 'S8', 'S25', 'S4', 'S13', 'S31', 'S09'] },
  { key: 'finish', label: 'Finish', types: ['S1', 'S7', 'S8', 'S25'] },
  { key: 'grey', label: 'Grey', types: ['S13'] },
  { key: 'cash', label: 'Cash', types: ['S4'] },
];
export const GREY_PURCHASE_TYPES = ['P1'];
