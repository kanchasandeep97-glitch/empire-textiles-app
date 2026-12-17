import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../theme';
import { Bill, Firm, Item, Party, get, login } from './api';
import { TITLES, day, money, shareInvoice, taxLines } from './invoice';

const Button = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <TouchableOpacity style={s.button} onPress={onPress}><Text style={s.buttonText}>{label}</Text></TouchableOpacity>
);

export default function PartyApp() {
  const [token, setToken] = useState('');
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [bills, setBills] = useState<Bill[]>([]);
  const [firms, setFirms] = useState<Firm[]>([]);
  const [parties, setParties] = useState<Party[]>([]);
  const [open, setOpen] = useState<{ bill: Bill; items: Item[] } | null>(null);
  const [search, setSearch] = useState('');

  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    try { await task(); } catch (e: any) { Alert.alert('Problem', e.message); }
    setBusy(false);
  };

  const signIn = () => run(async () => {
    const t = await login(id, password);
    const [b, f, p] = await Promise.all([
      get<Bill>(t, 'bills?select=*&order=bill_date.desc,cno,type,vno'),
      get<Firm>(t, 'firms?select=*&order=cno'),
      get<Party>(t, 'parties?select=*&order=code'),
    ]);
    setBills(b); setFirms(f); setParties(p); setToken(t); setPassword('');
  });

  const openBill = (b: Bill) => run(async () => {
    const items = await get<Item>(token, `bill_items?cno=eq.${b.cno}&type=eq.${b.type}&vno=eq.${b.vno}&order=srno`);
    setOpen({ bill: b, items });
  });

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!open) return false;
      setOpen(null);
      return true;
    });
    return () => sub.remove();
  }, [open]);

  const firm = (cno: number) => firms.find((f) => f.cno === cno);
  const spinner = busy && <ActivityIndicator size="large" color={Colors.teal} />;

  if (!token) {
    return (
      <SafeAreaView style={[s.screen, { justifyContent: 'center' }]}>
        <Text style={s.title}>Empire Textiles</Text>
        <TextInput style={s.input} placeholder="Login ID" autoCapitalize="none" value={id} onChangeText={setId} />
        <TextInput style={s.input} placeholder="Password" secureTextEntry autoCapitalize="none" value={password} onChangeText={setPassword} />
        {spinner || <Button label="Sign in" onPress={signIn} />}
      </SafeAreaView>
    );
  }

  if (open) {
    const b = open.bill;
    return (
      <SafeAreaView style={s.screen}>
        <ScrollView>
          <Text style={s.link} onPress={() => setOpen(null)}>‹ Back</Text>
          <Text style={s.title}>{TITLES[b.type] ?? 'Bill'} {b.bill_no}</Text>
          <Text style={s.sub}>{firm(b.cno)?.name} · {day(b.bill_date)}</Text>
          {open.items.map((i) => (
            <View key={i.srno} style={s.card}>
              <Text style={s.bold}>{i.quality}</Text>
              <Text style={s.sub}>Pcs {i.pcs} · Mts {i.mts} · Rate {i.rate}</Text>
              <Text style={s.bold}>{money(i.amount)}</Text>
            </View>
          ))}
          <View style={s.card}>
            {taxLines(b).map(([l, v]) => <Text key={l} style={s.sub}>{l}: {money(v)}</Text>)}
            <Text style={s.title}>Total {money(b.amount)}</Text>
          </View>
          <Button label="Download / share PDF" onPress={() => run(() => shareInvoice(b, open.items, firm(b.cno), parties.find((p) => p.code === b.party_code)))} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  const shown = bills.filter((b) => `${b.bill_no} ${day(b.bill_date)} ${firm(b.cno)?.name}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <SafeAreaView style={s.screen}>
      <Text style={s.link} onPress={() => { setToken(''); setBills([]); }}>Sign out</Text>
      <Text style={s.title}>{parties[0]?.name}</Text>
      <TextInput style={s.input} placeholder="Search bill no, date or firm" value={search} onChangeText={setSearch} />
      {spinner}
      <FlatList
        data={shown}
        keyExtractor={(b) => `${b.cno}-${b.type}-${b.vno}`}
        ListEmptyComponent={<Text style={s.sub}>No bills found.</Text>}
        renderItem={({ item: b }) => (
          <TouchableOpacity style={s.card} disabled={busy} onPress={() => openBill(b)}>
            <Text style={s.bold}>{TITLES[b.type] ?? 'Bill'} {b.bill_no} · {money(b.amount)}</Text>
            <Text style={s.sub}>{day(b.bill_date)} · {firm(b.cno)?.name}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.canvas, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, marginVertical: 8 },
  sub: { color: Colors.textSecondary, marginTop: 2 },
  bold: { fontWeight: '700', color: Colors.textPrimary },
  link: { color: Colors.teal, fontWeight: '700', paddingVertical: 6 },
  input: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 10, padding: 12, marginBottom: 10 },
  card: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, padding: 12, marginBottom: 8 },
  button: { backgroundColor: Colors.teal, borderRadius: 10, padding: 14, alignItems: 'center', marginVertical: 8 },
  buttonText: { color: Colors.white, fontWeight: '700' },
});
