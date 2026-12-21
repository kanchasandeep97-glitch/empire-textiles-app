import React from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, Radius } from '../theme';
import { api } from './api';
import { APP_VERSION } from './config';
import { drcr, money, when } from './format';
import { Chips, Header, Screen, st, useLoad, useSession } from './ui';
import type { Route } from './ClientApp';

const TILES: { title: string; hint: string; icon: string; route: Route }[] = [
  { title: 'Sales Bills', hint: 'Invoices & bill details', icon: '🧾', route: { name: 'bills', kind: 'sales' } },
  { title: 'Party Ledger', hint: 'Account statements', icon: '📒', route: { name: 'parties', mode: 'ledger' } },
  { title: 'Outstanding', hint: 'Receivable & payable', icon: '⏳', route: { name: 'parties', mode: 'outstanding' } },
  { title: 'Bank', hint: 'Receipts & payments', icon: '🏦', route: { name: 'bank' } },
  { title: 'Grey Purchase', hint: 'Grey purchase bills', icon: '📦', route: { name: 'bills', kind: 'grey' } },
  { title: 'Mill Received', hint: 'Goods received from mills', icon: '🏭', route: { name: 'mill' } },
];

export default function Home({ go }: { go: (r: Route) => void }) {
  const { overview, cno, setCno, firmName, signOut, refresh } = useSession();
  const totals = useLoad(() => api.parties({ cno, kind: 'all', partiesOnly: true, sort: 'name', limit: 1 }), [cno]);
  const left = overview.me.days_left;
  return (
    <Screen>
      <Header title={overview.me.company_name} subtitle={`Updated ${when(overview.synced_at)}`}
        right={<Pressable onPress={signOut} hitSlop={10}><Text style={{ color: Colors.white, fontWeight: '700' }}>Sign out</Text></Pressable>} />
      <ScrollView refreshControl={<RefreshControl refreshing={false} onRefresh={() => { refresh(); totals.reload(); }} />}>
        {overview.firms.length > 1
          ? <Chips options={overview.firms.map(f => ({ key: String(f.cno), label: f.firm }))} value={String(cno)} onChange={k => setCno(+k)} />
          : <Text style={[st.sub, { marginHorizontal: 14, marginTop: 10 }]}>{firmName}</Text>}
        {left <= 7 ? <View style={s.warn}><Text style={s.warnText}>Your licence ends in {left} day{left === 1 ? '' : 's'}. Please renew to keep access.</Text></View> : null}
        <View style={s.sums}>
          <View style={[s.sum, { backgroundColor: Colors.greenSoft }]}>
            <Text style={st.sumLabel}>To receive</Text>
            <Text style={[st.sumValue, { color: Colors.green }]} adjustsFontSizeToFit numberOfLines={1}>{totals.data ? money(totals.data.receivable) : '…'}</Text>
          </View>
          <View style={[s.sum, { backgroundColor: Colors.amberSoft }]}>
            <Text style={st.sumLabel}>To pay</Text>
            <Text style={[st.sumValue, { color: Colors.amber }]} adjustsFontSizeToFit numberOfLines={1}>{totals.data ? money(totals.data.payable) : '…'}</Text>
          </View>
        </View>
        <View style={s.grid}>
          {TILES.map(t => (
            <Pressable key={t.title} style={({ pressed }) => [s.tile, pressed && { opacity: 0.7 }]} onPress={() => go(t.route)}>
              <Text style={s.icon}>{t.icon}</Text>
              <Text style={s.tileTitle}>{t.title}</Text>
              <Text style={st.sub}>{t.hint}</Text>
            </Pressable>
          ))}
        </View>
        <Text style={[st.sub, { textAlign: 'center', margin: 16 }]}>
          {overview.me.client_name} · licence until {overview.me.license_expires_at ? overview.me.license_expires_at.slice(0, 10).split('-').reverse().join('-') : '-'}
        </Text>
        <Text style={[st.sub, { textAlign: 'center', marginBottom: 20, opacity: 0.7 }]}>Version {APP_VERSION}</Text>
      </ScrollView>
    </Screen>
  );
}

const s = StyleSheet.create({
  warn: { backgroundColor: Colors.amberSoft, marginHorizontal: 12, marginTop: 10, padding: 10, borderRadius: Radius.md },
  warnText: { color: Colors.amber, fontWeight: '600' },
  sums: { flexDirection: 'row', gap: 10, marginHorizontal: 12, marginTop: 12 },
  sum: { flex: 1, padding: 12, borderRadius: Radius.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 6, marginTop: 6 },
  tile: { width: '47%', margin: '1.5%', backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.lg, padding: 14, minHeight: 112 },
  icon: { fontSize: 26, marginBottom: 6 },
  tileTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
});
