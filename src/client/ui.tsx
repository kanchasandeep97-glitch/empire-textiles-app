import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius } from '../theme';
import { errText, Overview } from './api';
import { dmy, Period, periods } from './format';

// ---------- session (who is signed in, which firm is selected) ----------
export type Session = { overview: Overview; cno: number; setCno: (n: number) => void; firmName: string; typeName: (t: string) => string;
  signOut: () => void; refresh: () => void };
export const SessionCtx = createContext<Session>(null as unknown as Session);
export const useSession = () => useContext(SessionCtx);

// ---------- hooks ----------
export function useDebounced<T>(value: T, ms = 400): T {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}

/** loads a list page by page; ignores answers that arrive after the filters changed */
export function usePaged<X extends { total: number; rows: any[] }>(load: (offset: number) => Promise<X>, deps: unknown[]) {
  type T = X['rows'][number];
  const [rows, setRows] = useState<T[]>([]);
  const [extra, setExtra] = useState<X | null>(null);
  const [loading, setLoading] = useState(true);
  const [more, setMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const gen = useRef(0);
  const count = useRef(0);
  const run = async (reset: boolean) => {
    const id = ++gen.current;
    reset ? setLoading(true) : setMore(true);
    setError(null);
    try {
      const res = await load(reset ? 0 : count.current);
      if (id !== gen.current) return;
      count.current = (reset ? 0 : count.current) + res.rows.length;
      setRows(prev => (reset ? res.rows : [...prev, ...res.rows]));
      setExtra(res);
    } catch (e) {
      if (id === gen.current) setError(errText(e));
    } finally {
      if (id === gen.current) { setLoading(false); setMore(false); }
    }
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { run(true); }, deps);
  return { rows, extra, total: extra?.total ?? 0, loading, more, error, reload: () => run(true),
    loadMore: () => { if (!loading && !more && !error && extra && rows.length < extra.total) run(false); } };
}

export function useLoad<T>(load: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const gen = useRef(0);
  const run = useCallback(async () => {
    const id = ++gen.current; setLoading(true); setError(null);
    try { const d = await load(); if (id === gen.current) setData(d); }
    catch (e) { if (id === gen.current) setError(errText(e)); }
    finally { if (id === gen.current) setLoading(false); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => { run(); }, [run]);
  return { data, loading, error, reload: run };
}

// ---------- building blocks ----------
export function Header({ title, subtitle, onBack, right }: { title: string; subtitle?: string; onBack?: () => void; right?: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[st.header, { paddingTop: insets.top + 10 }]}>
      {onBack ? <Pressable onPress={onBack} hitSlop={12} style={st.back}><Text style={st.backText}>‹</Text></Pressable> : null}
      <View style={{ flex: 1 }}>
        <Text style={st.headerTitle} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text style={st.headerSub} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function Screen({ children }: { children: React.ReactNode }) {
  return <View style={st.screen}>{children}</View>;
}

export function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (s: string) => void; placeholder: string }) {
  return <TextInput style={st.search} value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor={Colors.textMuted}
    autoCapitalize="none" autoCorrect={false} clearButtonMode="while-editing" />;
}

export function Chips<T extends string>({ options, value, onChange }: { options: { key: T; label: string }[]; value: T; onChange: (k: T) => void }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={st.chipRow} contentContainerStyle={{ paddingHorizontal: 12, gap: 8, alignItems: 'center' }}>
      {options.map(o => (
        <Pressable key={o.key} onPress={() => onChange(o.key)} style={[st.chip, o.key === value && st.chipOn]}>
          <Text style={[st.chipText, o.key === value && st.chipTextOn]}>{o.label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

export function PeriodChips({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  const list = React.useMemo(() => periods(), []);
  return <Chips options={list.map(p => ({ key: p.key, label: p.label }))} value={value.key}
    onChange={k => onChange(list.find(p => p.key === k) ?? list[0])} />;
}
export const defaultPeriod = (): Period => periods()[0];


// ---------- desktop-style filter fields ----------
const isoOf = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const todayIso = () => isoOf(new Date());
export const fyStartIso = () => { const n = new Date(); return `${n.getMonth() >= 3 ? n.getFullYear() : n.getFullYear() - 1}-04-01`; };

/** tap to pick a date (Android calendar dialog). value is 'YYYY-MM-DD' or empty */
export function DateField({ label, value, onChange, empty }: { label: string; value?: string; onChange: (iso: string) => void; empty: string }) {
  const open = () => {
    if (Platform.OS !== 'android') return;
    const [y, m, d] = (value || todayIso()).split('-').map(Number);
    DateTimePickerAndroid.open({ value: new Date(y, m - 1, d), mode: 'date',
      onChange: (e, date) => { if (e.type === 'set' && date) onChange(isoOf(date)); } });
  };
  return (
    <Pressable onPress={open} style={st.dateBox}>
      <Text style={st.dateLabel}>{label}</Text>
      <Text style={st.dateValue}>{value ? dmy(value) : empty}</Text>
    </Pressable>
  );
}
export function DateRange({ from, to, onChange }: { from?: string; to?: string; onChange: (from: string | undefined, to: string | undefined) => void }) {
  return (
    <View style={st.dateRow}>
      <DateField label="From date" value={from} empty="Start" onChange={v => onChange(v, to && to < v ? v : to)} />
      <DateField label="To date" value={to} empty="Today" onChange={v => onChange(from && from > v ? v : from, v)} />
    </View>
  );
}

/** company (firm) selector: plain text when there is only one firm */
export function CompanyField() {
  const { overview, cno, setCno, firmName } = useSession();
  const [open, setOpen] = useState(false);
  const many = overview.firms.length > 1;
  return (
    <>
      <Pressable disabled={!many} onPress={() => setOpen(true)} style={[st.dateBox, { marginHorizontal: 12, marginTop: 10 }]}>
        <Text style={st.dateLabel}>Company</Text>
        <Text style={st.dateValue} numberOfLines={1}>{firmName}{many ? '  ▾' : ''}</Text>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={st.modalBack} onPress={() => setOpen(false)}>
          <View style={st.modalCard}>
            <Text style={[st.title, { marginBottom: 8 }]}>Select company</Text>
            <FlatList data={overview.firms} keyExtractor={f => String(f.cno)} renderItem={({ item: f }) => (
              <Pressable onPress={() => { setCno(f.cno); setOpen(false); }} style={[st.pickRow, f.cno === cno && { backgroundColor: Colors.tealSoft }]}>
                <Text style={[st.title, f.cno === cno && { color: Colors.teal }]}>{f.firm}</Text>
              </Pressable>
            )} />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

export function Card({ children, onPress, style }: { children: React.ReactNode; onPress?: () => void; style?: object }) {
  return onPress
    ? <Pressable onPress={onPress} style={({ pressed }) => [st.card, style, pressed && { opacity: 0.7 }]}>{children}</Pressable>
    : <View style={[st.card, style]}>{children}</View>;
}

export function Summary({ items }: { items: { label: string; value: string; color?: string }[] }) {
  return (
    <View style={st.summary}>
      {items.map(i => (
        <View key={i.label} style={{ flex: 1 }}>
          <Text style={st.sumLabel}>{i.label}</Text>
          <Text style={[st.sumValue, i.color ? { color: i.color } : null]} numberOfLines={1} adjustsFontSizeToFit>{i.value}</Text>
        </View>
      ))}
    </View>
  );
}

export function Loading() { return <View style={st.center}><ActivityIndicator color={Colors.teal} size="large" /></View>; }
export function Empty({ text }: { text: string }) { return <View style={st.center}><Text style={[st.muted, { textAlign: 'center', alignSelf: 'stretch', paddingHorizontal: 8 }]}>{text}</Text></View>; }
export function ErrorView({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <View style={st.center}>
      <Text style={[st.muted, { color: Colors.red, textAlign: 'center' }]}>{message}</Text>
      {onRetry ? <Pressable onPress={onRetry} style={st.retry}><Text style={st.retryText}>Try again</Text></Pressable> : null}
    </View>
  );
}
export function Footer({ loading }: { loading: boolean }) { return loading ? <ActivityIndicator style={{ margin: 16 }} color={Colors.teal} /> : <View style={{ height: 24 }} />; }

export const st = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.canvas },
  header: { backgroundColor: Colors.teal, paddingHorizontal: 14, paddingBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
  back: { paddingRight: 6 },
  backText: { color: Colors.white, fontSize: 34, lineHeight: 34, marginTop: -4 },
  headerTitle: { color: Colors.white, fontSize: 18, fontWeight: '700' },
  headerSub: { color: Colors.tealMutedText, fontSize: 12, marginTop: 1 },
  search: { flexShrink: 0, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, marginHorizontal: 12, marginTop: 10, paddingHorizontal: 12, paddingVertical: 10, color: Colors.textPrimary },
  chipRow: { flexGrow: 0, flexShrink: 0, height: 40, marginTop: 10 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.pill, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border },
  chipOn: { backgroundColor: Colors.teal, borderColor: Colors.teal },
  chipText: { color: Colors.textSecondary, fontWeight: '600', fontSize: 13 },
  chipTextOn: { color: Colors.white },
  card: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, padding: 12, marginHorizontal: 12, marginTop: 8 },
  summary: { flexShrink: 0, flexDirection: 'row', gap: 10, backgroundColor: Colors.tealSoft, marginHorizontal: 12, marginTop: 10, padding: 12, borderRadius: Radius.md },
  sumLabel: { color: Colors.textSecondary, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.4 },
  sumValue: { color: Colors.textPrimary, fontSize: 17, fontWeight: '700', marginTop: 2 },
  dateRow: { flexDirection: 'row', gap: 10, marginHorizontal: 12, marginTop: 10, flexShrink: 0 },
  dateBox: { flex: 1, flexShrink: 0, backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, paddingHorizontal: 12, paddingVertical: 8 },
  dateLabel: { color: Colors.textSecondary, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.4 },
  dateValue: { color: Colors.textPrimary, fontSize: 15, fontWeight: '600', marginTop: 2 },
  modalBack: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', padding: 24 },
  modalCard: { backgroundColor: Colors.surface, borderRadius: Radius.lg, padding: 16, maxHeight: '70%' },
  pickRow: { paddingVertical: 12, paddingHorizontal: 10, borderRadius: Radius.md },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, minHeight: 160 },
  muted: { color: Colors.textMuted, fontSize: 15 },
  retry: { marginTop: 12, backgroundColor: Colors.teal, borderRadius: Radius.md, paddingHorizontal: 18, paddingVertical: 10 },
  retryText: { color: Colors.white, fontWeight: '700' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  title: { color: Colors.textPrimary, fontWeight: '700', fontSize: 15, flexShrink: 1 },
  sub: { color: Colors.textSecondary, fontSize: 12.5, marginTop: 2 },
  amount: { color: Colors.textPrimary, fontWeight: '700', fontSize: 15 },
  button: { backgroundColor: Colors.teal, borderRadius: Radius.md, padding: 14, alignItems: 'center', marginHorizontal: 12, marginTop: 14 },
  buttonText: { color: Colors.white, fontWeight: '700', fontSize: 15 },
  buttonAlt: { backgroundColor: Colors.surface, borderWidth: 1.5, borderColor: Colors.teal, borderRadius: Radius.md, padding: 13, alignItems: 'center', marginHorizontal: 12, marginTop: 10 },
  buttonAltText: { color: Colors.teal, fontWeight: '700', fontSize: 15 },
  actionRow: { flexDirection: 'row', gap: 10, marginHorizontal: 12, marginTop: 10, flexShrink: 0 },
  actionBtn: { flex: 1, backgroundColor: Colors.teal, borderRadius: Radius.md, paddingVertical: 11, alignItems: 'center' },
  actionBtnAlt: { flex: 1, backgroundColor: Colors.surface, borderWidth: 1.5, borderColor: Colors.teal, borderRadius: Radius.md, paddingVertical: 10, alignItems: 'center' },
});
