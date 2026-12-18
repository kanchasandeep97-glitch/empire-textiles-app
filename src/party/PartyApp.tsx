import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, FlatList, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../theme';
import Dropdown from './Dropdown';
import { s } from './styles';
import { Bill, Firm, Item, Party, get, login } from './api';
import { day, fyOf, money, shareInvoice, sideOf, taxLines, titleOf } from './invoice';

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
  const [cno, setCno] = useState(0);
  const [year, setYear] = useState('');
  const [side, setSide] = useState('S');
  const [ready, setReady] = useState(false);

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
    const mine = f.filter((x) => b.some((y) => y.cno === x.cno));
    const first = b[0];
    const years = new Set(b.filter((y) => y.cno === first?.cno).map((y) => fyOf(y.bill_date)));
    setCno(first?.cno ?? 0); setYear(first ? fyOf(first.bill_date) : '');
    setReady(mine.length <= 1 && years.size <= 1);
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
          <Text style={s.title}>{titleOf(b)} {b.bill_no}</Text>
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

  const mine = firms.filter((f) => bills.some((b) => b.cno === f.cno));
  const years = [...new Set(bills.filter((b) => b.cno === cno).map((b) => fyOf(b.bill_date)))].sort().reverse();
  if (!ready) {
    return (
      <SafeAreaView style={s.screen}>
        <Text style={s.title}>Select company and year</Text>
        <Dropdown label="Company" value={String(cno)} options={mine.map((f) => ({ value: String(f.cno), label: f.name }))}
          onChange={(v) => { setCno(+v); setYear([...new Set(bills.filter((b) => b.cno === +v).map((b) => fyOf(b.bill_date)))].sort().reverse()[0]); }} />
        <Dropdown label="Year" value={year} options={years.map((y) => ({ value: y, label: y }))} onChange={setYear} />
        <Button label="Continue" onPress={() => setReady(true)} />
      </SafeAreaView>
    );
  }

  const shown = bills.filter((b) => b.cno === cno && fyOf(b.bill_date) === year && sideOf(b.type) === side
    && `${b.bill_no} ${day(b.bill_date)} ${b.type_name}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <SafeAreaView style={s.screen}>
      <Text style={s.link} onPress={() => { setToken(''); setBills([]); setReady(false); }}>Sign out</Text>
      <Text style={s.title}>{parties[0]?.name}</Text>
      <Text style={s.sub}>{firm(cno)?.name} · {year}  <Text style={s.link} onPress={() => setReady(false)}>Change</Text></Text>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {[['S', 'Sales'], ['P', 'Purchase']].map(([k, l]) => (
          <TouchableOpacity key={k} style={[s.card, { flex: 1, alignItems: 'center' }, side === k && { borderColor: Colors.teal }]} onPress={() => setSide(k)}>
            <Text style={s.bold}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput style={s.input} placeholder="Search bill no, date or type" value={search} onChangeText={setSearch} />
      {spinner}
      <FlatList
        data={shown}
        keyExtractor={(b) => `${b.cno}-${b.type}-${b.vno}`}
        ListEmptyComponent={<Text style={s.sub}>No bills found.</Text>}
        renderItem={({ item: b }) => (
          <TouchableOpacity style={s.card} disabled={busy} onPress={() => openBill(b)}>
            <Text style={s.bold}>{titleOf(b)} {b.bill_no} · {money(b.amount)}</Text>
            <Text style={s.sub}>{day(b.bill_date)}</Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
