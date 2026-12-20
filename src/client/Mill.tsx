import React, { useState } from 'react';
import { FlatList, RefreshControl, Text, View } from 'react-native';
import { api, MillRow } from './api';
import { dmy, inr, qty } from './format';
import { Card, defaultPeriod, Empty, ErrorView, Footer, Header, Loading, PeriodChips, Screen, SearchBar, st, Summary, useDebounced, usePaged, useSession } from './ui';

const D = ({ l, v }: { l: string; v: string | number | null | undefined }) => (v === null || v === undefined || v === '' ? null : (
  <View style={[st.rowBetween, { paddingVertical: 1 }]}><Text style={st.sub}>{l}</Text><Text style={[st.sub, { color: '#1B2430' }]}>{String(v)}</Text></View>));

export function MillScreen({ onBack }: { onBack: () => void }) {
  const { cno, typeName } = useSession();
  const [period, setPeriod] = useState(defaultPeriod());
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const search = useDebounced(q);
  const list = usePaged((offset) => api.mill({ cno, from: period.from, to: period.to, search, offset }), [cno, period.key, search]);
  return (
    <Screen>
      <Header title="Mill Received" onBack={onBack} />
      <SearchBar value={q} onChange={setQ} placeholder="Search mill, lot, quality, card no…" />
      <PeriodChips value={period} onChange={setPeriod} />
      {list.extra ? <Summary items={[{ label: 'Entries', value: String(list.total) }, { label: 'Received mts', value: qty(list.extra.rec_mts) }, { label: 'Pieces', value: qty(list.extra.rec_pcs) }]} /> : null}
      {list.error && !list.rows.length ? <ErrorView message={list.error} onRetry={list.reload} />
        : list.loading && !list.rows.length ? <Loading />
        : <FlatList data={list.rows} keyExtractor={(r: MillRow) => `${r.type}-${r.vno}-${r.lot}-${r.date}`} onEndReached={list.loadMore} onEndReachedThreshold={0.5}
            refreshControl={<RefreshControl refreshing={false} onRefresh={list.reload} />}
            ListEmptyComponent={<Empty text="No mill entries for this period." />} ListFooterComponent={<Footer loading={list.more} />}
            renderItem={({ item: r }) => {
              const k = `${r.type}-${r.vno}-${r.lot}-${r.date}`;
              return (
                <Card onPress={() => setOpen(open === k ? null : k)}>
                  <View style={st.rowBetween}>
                    <Text style={[st.title, { flex: 1 }]} numberOfLines={2}>{r.mill ?? '-'}</Text>
                    <Text style={st.amount}>{qty(r.rec_mts)} mts</Text>
                  </View>
                  <View style={st.rowBetween}>
                    <Text style={st.sub} numberOfLines={1}>{r.quality ?? ''}{r.lot ? ` · Lot ${r.lot}` : ''}</Text>
                    <Text style={st.sub}>{dmy(r.date)}</Text>
                  </View>
                  {open === k ? (
                    <View style={{ marginTop: 8 }}>
                      <D l="Entry" v={`${typeName(r.type)} ${r.vno}`} /><D l="Process" v={r.process} /><D l="Pieces received" v={r.rec_pcs != null ? qty(r.rec_pcs) : null} />
                      <D l="Meters sent (weight/mts)" v={r.wmts != null ? qty(r.wmts) : null} /><D l="Job rate" v={r.jobrate ? `₹${inr(r.jobrate)}` : null} />
                      <D l="Rate" v={r.rate ? `₹${inr(r.rate)}` : null} /><D l="Card no" v={r.cardno} /><D l="Despatch no" v={r.despno} /><D l="Seconds" v={r.seconds ? qty(r.seconds) : null} />
                    </View>
                  ) : null}
                </Card>
              );
            }} />}
    </Screen>
  );
}
