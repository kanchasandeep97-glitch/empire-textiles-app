import { Linking } from 'react-native';

/** first mobile number found in a text, as an international number for wa.me (India: adds 91) */
export function waNumber(text: string | null | undefined): string | null {
  const m = String(text ?? '').replace(/[\s\-()+]/g, '').match(/(?:91|0)?([6-9]\d{9})/);
  return m ? '91' + m[1] : null;
}
/** opens WhatsApp with the message ready; with a number it opens that party's chat, without one you pick the contact */
export async function openWhatsApp(mobile: string | null | undefined, text: string): Promise<boolean> {
  const n = waNumber(mobile);
  const url = `https://wa.me/${n ?? ''}?text=${encodeURIComponent(text)}`;
  try { await Linking.openURL(url); return true; } catch { return false; }
}
