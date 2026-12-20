import React, { useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import { Colors } from '../theme';
import { api, BankRow } from './api';
import { dmy, money } from './format';
import { Card, Chips, defaultPeriod, Empty, ErrorView, Footer, Header, Loading, PeriodChips, Screen, SearchBar, st, Summary, useDebounced, usePaged, useSession } from './ui';

type Kind = 'all' | 'B1' | 'B2';
export function BankScreen({ onBack }: { onBack: () => void }) {
  const { cno } = useSession();
  const [period, setPeriod] = useState(defaultPeriod());
  const [kind, setKind] = useState<Kind>('all');
  const [bank, setBank] = useState('all');
  const [q, setQ] = useState('');
  const search = useDebounced(q);
  const list = usePaged((offset) => api.bank({ cno, kind: kind === 'all' ? undefined : kind, bank: bank === 'all' ? undefined : bank,
    from: period.from, to: period.to, search, offset }), [cno, period.key, kind, bank, search]);
  const banks = list.extra?.banks ?? [];
  return (
    <Screen>
      <Header title="Bank Receipts & Payments" onBack={onBack} />
      <SearchBar value={q} onChange={setQ} placeholder="Search party, narration, voucher…" />
      <Chips options={[{ key: 'all', label: 'All' }, { key: 'B1', label: 'Receipts' }, { key: 'B2', label: 'Payments' }]} value={kind} onChange={setKind} />
      {banks.length > 1 ? <Chips options={[{ key: 'all', label: 'All banks' }, ...banks.map(b => ({ key: b, label: b }))]} value={bank} onChange={setBank} /> : null}
      <PeriodChips value={period} onChange={setPeriod} />
      {list.extra ? <Summary items={[{ label: 'Receipts', value: money(list.extra.receipts), color: Colors.green }, { label: 'Payments', value: money(list.extra.payments), color: Colors.amber }]} /> : null}
      {list.error && !list.rows.length ? <ErrorView message={list.error} onRetry={list.reload} />
        : list.loading && !list.rows.length ? <Loading />
        : <FlatList data={list.rows} keyExtractor={(r: BankRow) => `${r.type}-${r.vno}`} onEndReached={list.loadMore} onEndReachedThreshold={0.5}
            refreshControl={<RefreshControl refreshing={false} onRefresh={list.reload} />}
            ListEmptyComponent={<Empty text="No bank entries for this period." />} ListFooterComponent={<Footer loading={list.more} />}
            renderItem={({ item: r }) => (
              <Card>
                <View style={st.rowBetween}>
                  <Text style={[st.title, { flex: 1 }]} numberOfLines={2}>{r.party ?? '-'}</Text>
                  <Text style={[st.amount, { color: r.type === 'B1' ? Colors.green : Colors.amber }]}>{r.type === 'B1' ? '+' : '-'} {money(r.amount)}</Text>
                </View>
                <View style={st.rowBetween}>
                  <Text style={st.sub}>{r.type === 'B1' ? 'Receipt' : 'Payment'} {r.vno}{r.bank ? ` · ${r.bank}` : ''}</Text>
                  <Text style={st.sub}>{dmy(r.date)}</Text>
                </View>
                {r.narration ? <Text style={st.sub} numberOfLines={2}>{r.narration}</Text> : null}
              </Card>
            )} />}
    </Screen>
  );
}
