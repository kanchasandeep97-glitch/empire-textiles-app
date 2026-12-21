import React, { useState } from 'react';
import { FlatList, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { Colors } from '../theme';
import { api, BillRow } from './api';
import { GREY_PURCHASE_TYPES, SALES_GROUPS } from './config';
import { dmy, inr, money, qty } from './format';
import { shareBillPdf, totalsOf } from './pdf';
import { openWhatsApp } from './share';
import { Card, Chips, defaultPeriod, Empty, ErrorView, Footer, Header, Loading, PeriodChips, Screen, SearchBar, st, Summary, useDebounced, useLoad, usePaged, useSession } from './ui';

export function BillsScreen({ kind, onBack, onOpen }: { kind: 'sales' | 'grey'; onBack: () => void; onOpen: (b: BillRow) => void }) {
  const { cno, typeName } = useSession();
  const [period, setPeriod] = useState(defaultPeriod());
  const [group, setGroup] = useState('all');
  const [q, setQ] = useState('');
  const search = useDebounced(q);
  const types = kind === 'grey' ? GREY_PURCHASE_TYPES : SALES_GROUPS.find(g => g.key === group)!.types;
  const list = usePaged((offset) => api.bills({ cno, types, from: period.from, to: period.to, search, offset }), [cno, period.key, group, search, kind]);
  return (
    <Screen>
      <Header title={kind === 'grey' ? 'Grey Purchase' : 'Sales Bills'} onBack={onBack} />
      <SearchBar value={q} onChange={setQ} placeholder="Search party, bill no, challan…" />
      {kind === 'sales' ? <Chips options={SALES_GROUPS.map(g => ({ key: g.key, label: g.label }))} value={group} onChange={setGroup} /> : null}
      <PeriodChips value={period} onChange={setPeriod} />
      {list.extra ? <Summary items={[{ label: 'Bills', value: String(list.total) }, { label: 'Total amount', value: money(list.extra.amount) }]} /> : null}
      {list.error && !list.rows.length ? <ErrorView message={list.error} onRetry={list.reload} />
        : list.loading && !list.rows.length ? <Loading />
        : <FlatList data={list.rows} keyExtractor={(b) => `${b.type}-${b.vno}`} onEndReached={list.loadMore} onEndReachedThreshold={0.5}
            refreshControl={<RefreshControl refreshing={false} onRefresh={list.reload} />}
            ListEmptyComponent={<Empty text="No bills found for this period." />}
            ListFooterComponent={<Footer loading={list.more} />}
            renderItem={({ item: b }) => (
              <Card onPress={() => onOpen(b)}>
                <View style={st.rowBetween}>
                  <Text style={[st.title, { flex: 1 }]} numberOfLines={2}>{b.party ?? '-'}</Text>
                  <Text style={[st.amount, { flexShrink: 0, paddingLeft: 6, paddingRight: 4 }]}>{b.bill || b.vno}</Text>
                </View>
                <View style={st.rowBetween}>
                  <Text style={[st.sub, { flex: 1 }]} numberOfLines={1}>{typeName(b.type)}</Text>
                  <Text style={[st.sub, { flexShrink: 0, paddingLeft: 6, paddingRight: 4 }]}>{dmy(b.date)}</Text>
                </View>
                <Text style={st.sub}>
                  {b.mts ? `${qty(b.mts)} mts${b.pcs ? ` · ${qty(b.pcs)} pcs` : ''} · ` : ''}
                  <Text style={{ fontWeight: '700', color: Colors.textPrimary }}>{money(b.amount)}</Text>
                </Text>
              </Card>
            )} />}
    </Screen>
  );
}

const Line = ({ l, v, bold }: { l: string; v: string; bold?: boolean }) => (
  <View style={[st.rowBetween, { paddingVertical: 3 }]}>
    <Text style={[st.sub, bold && { color: Colors.textPrimary, fontWeight: '700', fontSize: 15 }]}>{l}</Text>
    <Text style={[st.amount, !bold && { fontWeight: '500' }, bold && { fontSize: 16 }]}>{v}</Text>
  </View>
);

export function BillDetailScreen({ type, vno, onBack }: { type: string; vno: number; onBack: () => void }) {
  const { cno, typeName, firmName } = useSession();
  const d = useLoad(() => api.billDetail(cno, type, vno), [cno, type, vno]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const title = typeName(type);
  const share = async () => {
    if (!d.data) return;
    setBusy(true); setMsg(null);
    try { await shareBillPdf(d.data, title); } catch { setMsg('Could not create the PDF. Please try again.'); }
    setBusy(false);
  };
  const b = d.data?.bill;
  const chat = async () => {
    if (!d.data || !b) return;
    const ok = await openWhatsApp(d.data.party?.mobile, `${firmName}\n${title} ${b.bill || b.vno} dated ${dmy(b.date)}\nAmount: ${money(b.billamt)}\n\nThank you.`);
    if (!ok) setMsg('WhatsApp could not be opened on this phone.');
  };
  return (
    <Screen>
      <Header title={`${title}`} subtitle={b ? `${b.bill || b.vno} · ${dmy(b.date)}` : undefined} onBack={onBack} />
      {d.error ? <ErrorView message={d.error} onRetry={d.reload} /> : d.loading || !d.data || !b ? <Loading /> : (
        <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
          <Card>
            <Text style={st.title}>{b.code}</Text>
            {d.data.party ? <Text style={st.sub}>{[d.data.party.address1, d.data.party.address2, d.data.party.city1].filter(Boolean).join(', ')}</Text> : null}
            {d.data.party?.gstin ? <Text style={st.sub}>GSTIN: {d.data.party.gstin}</Text> : null}
            <View style={{ height: 8 }} />
            <Line l="Bill no" v={String(b.bill || b.vno)} />
            <Line l="Voucher" v={`${b.type}-${b.vno}`} />
            <Line l="Date" v={dmy(b.date)} />
            {b.challan ? <Line l="Challan" v={String(b.challan)} /> : null}
            {b.place ? <Line l="Place" v={String(b.place)} /> : null}
            {b.totmts ? <Line l="Total meters" v={qty(b.totmts)} /> : null}
          </Card>
          <Text style={[st.sub, { marginHorizontal: 16, marginTop: 14, fontWeight: '700' }]}>ITEMS ({d.data.items.length})</Text>
          {d.data.items.map((i, n) => (
            <Card key={n}>
              <View style={st.rowBetween}><Text style={st.title}>{i.qual || 'Item'}</Text><Text style={st.amount}>{money(i.amt)}</Text></View>
              <Text style={st.sub}>{qty(i.mts)} {i.unit || 'mts'}{i.pcs ? ` · ${qty(i.pcs)} pcs` : ''} × ₹{inr(i.rate)}{i.hsn_code ? ` · HSN ${i.hsn_code}` : ''}</Text>
            </Card>
          ))}
          <Card>
            {totalsOf(b).map(([l, v]) => <Line key={l} l={l} v={money(v)} />)}
            <View style={{ height: 1, backgroundColor: Colors.divider, marginVertical: 6 }} />
            <Line l="Bill amount" v={money(b.billamt)} bold />
            {b.tdsamt ? <Line l="TDS" v={money(b.tdsamt)} /> : null}
            {b.rec_amt ? <Line l="Received" v={money(b.rec_amt)} /> : null}
          </Card>
          {d.data.einv?.irn ? <Card><Text style={st.sub}>E-invoice</Text><Text style={[st.sub, { color: Colors.textPrimary }]} selectable>IRN: {d.data.einv.irn}</Text>
            <Text style={st.sub}>Ack no: {d.data.einv.ack_no}{d.data.einv.ack_date ? ` · ${String(d.data.einv.ack_date).slice(0, 10).split('-').reverse().join('-')}` : ''}</Text></Card> : null}
          {msg ? <Text style={{ color: Colors.red, textAlign: 'center', marginTop: 10 }}>{msg}</Text> : null}
          <Pressable onPress={share} disabled={busy} style={[st.button, busy && { opacity: 0.6 }]}><Text style={st.buttonText}>{busy ? 'Preparing…' : 'Share PDF (WhatsApp, email…)'}</Text></Pressable>
          <Pressable onPress={chat} style={st.buttonAlt}><Text style={st.buttonAltText}>Send bill details on WhatsApp</Text></Pressable>
        </ScrollView>
      )}
    </Screen>
  );
}
