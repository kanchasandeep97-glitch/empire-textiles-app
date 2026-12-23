import React, { useState } from 'react';
import { FlatList, Linking, Pressable, RefreshControl, Text, View } from 'react-native';
import { Colors } from '../theme';
import { api, errText, LedgerRow, PartyRow } from './api';
import { downloadLedgerExcel, downloadPartiesExcel } from './excel';
import { dmy, drcr, money } from './format';
import { shareLedgerPdf } from './pdf';
import { openWhatsApp } from './share';
import { Card, Chips, CompanyField, DateRange, defaultPeriod, Empty, ErrorView, Footer, fyStartIso, Header, Loading, PeriodChips, Screen, SearchBar, st, Summary, todayIso, useDebounced, useLoad, usePaged, useSession } from './ui';

type Kind = 'all' | 'dr' | 'cr';

/** mode 'ledger': every party, A-Z.  mode 'outstanding': who owes whom, biggest first. */
export function PartiesScreen({ mode, onBack, onOpen }: { mode: 'ledger' | 'outstanding'; onBack: () => void; onOpen: (code: string) => void }) {
  const { cno } = useSession();
  const [kind, setKind] = useState<Kind>(mode === 'outstanding' ? 'dr' : 'all');
  const [partiesOnly, setPartiesOnly] = useState(true);
  const [q, setQ] = useState('');
  const search = useDebounced(q);
  const list = usePaged((offset) => api.parties({ cno, kind, partiesOnly, sort: mode === 'outstanding' ? 'amount' : 'name', search, offset }),
    [cno, kind, partiesOnly, search, mode]);
  const kinds = mode === 'outstanding'
    ? [{ key: 'dr' as Kind, label: 'To receive' }, { key: 'cr' as Kind, label: 'To pay' }]
    : [{ key: 'all' as Kind, label: 'All' }, { key: 'dr' as Kind, label: 'They owe us' }, { key: 'cr' as Kind, label: 'We owe them' }];
  const sum = list.extra
    ? (kind === 'dr' ? [{ label: 'Parties', value: String(list.total) }, { label: 'To receive', value: money(list.extra.receivable), color: Colors.green }]
      : kind === 'cr' ? [{ label: 'Parties', value: String(list.total) }, { label: 'To pay', value: money(list.extra.payable), color: Colors.amber }]
      : [{ label: 'To receive', value: money(list.extra.receivable), color: Colors.green }, { label: 'To pay', value: money(list.extra.payable), color: Colors.amber }])
    : null;
  return (
    <Screen>
      <Header title={mode === 'outstanding' ? 'Outstanding' : 'Party Ledger'} onBack={onBack} />
      <SearchBar value={q} onChange={setQ} placeholder="Search party, city, mobile…" />
      <Chips options={kinds} value={kind} onChange={setKind} />
      <Chips options={[{ key: 'p', label: 'Parties' }, { key: 'a', label: 'All accounts (cash, bank…)' }]} value={partiesOnly ? 'p' : 'a'} onChange={k => setPartiesOnly(k === 'p')} />
      {sum ? <Summary items={sum} /> : null}
      {list.error && !list.rows.length ? <ErrorView message={list.error} onRetry={list.reload} />
        : list.loading && !list.rows.length ? <Loading />
        : <FlatList data={list.rows} keyExtractor={(p: PartyRow) => p.code} onEndReached={list.loadMore} onEndReachedThreshold={0.5}
            refreshControl={<RefreshControl refreshing={false} onRefresh={list.reload} />}
            ListEmptyComponent={<Empty text="No parties found." />} ListFooterComponent={<Footer loading={list.more} />}
            renderItem={({ item: p }) => (
              <Card onPress={() => onOpen(p.code)}>
                <View style={st.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text style={st.title} numberOfLines={2}>{p.code}</Text>
                    <Text style={st.sub}>{[p.city, p.mobile].filter(Boolean).join(' · ')}</Text>
                  </View>
                  <Text style={[st.amount, { color: p.bal > 0.004 ? Colors.green : p.bal < -0.004 ? Colors.amber : Colors.textPrimary }]}>{drcr(p.bal)}</Text>
                </View>
              </Card>
            )} />}
    </Screen>
  );
}


/** Party Ledger: every account, no tabs. Filters like the desktop ledger: company, A/C name, from / to date. */
export function AllAccountsScreen({ onBack, onOpen }: { onBack: () => void; onOpen: (code: string) => void }) {
  const { cno, firmName } = useSession();
  const [from, setFrom] = useState<string | undefined>(fyStartIso());
  const [to, setTo] = useState<string | undefined>(todayIso());
  const [q, setQ] = useState('');
  const search = useDebounced(q);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const list = usePaged((offset) => {
    if (from && to && from > to) throw new Error('From date must be on or before To date.');
    return api.parties({ cno, kind: 'all', partiesOnly: false, sort: 'name', search, from, to, offset });
  }, [cno, from, to, search]);
  const x = list.extra;
  const excel = async () => {
    setBusy(true); setNote(null);
    try { await downloadPartiesExcel({ cno, firm: firmName, search, from, to }); }
    catch (e) { setNote(errText(e)); }
    setBusy(false);
  };
  return (
    <Screen>
      <Header title="Party Ledger" subtitle={firmName} onBack={onBack} />
      <CompanyField />
      <SearchBar value={q} onChange={setQ} placeholder="A/C name, city, mobile…" />
      <DateRange from={from} to={to} onChange={(f, t) => { setFrom(f); setTo(t); }} />
      <View style={st.actionRow}>
        <Pressable onPress={excel} disabled={busy || !x} style={[st.actionBtn, (busy || !x) && { opacity: 0.6 }]}>
          <Text style={st.buttonText}>{busy ? 'Preparing Excel…' : 'Download Excel'}</Text>
        </Pressable>
      </View>
      {note ? <Text style={{ color: Colors.red, textAlign: 'center', marginTop: 6 }}>{note}</Text> : null}
      {x ? <Summary items={[{ label: 'Accounts', value: String(x.total) }, { label: 'To receive', value: money(x.receivable), color: Colors.green }, { label: 'To pay', value: money(x.payable), color: Colors.amber }]} /> : null}
      {x ? <Summary items={[{ label: 'Opening', value: drcr(x.total_opening) }, { label: 'Debit', value: money(x.total_dr) }, { label: 'Credit', value: money(x.total_cr) }]} /> : null}
      {list.error && !list.rows.length ? <ErrorView message={list.error} onRetry={list.reload} />
        : list.loading && !list.rows.length ? <Loading />
        : <FlatList data={list.rows} keyExtractor={(p: PartyRow) => p.code} onEndReached={list.loadMore} onEndReachedThreshold={0.5}
            refreshControl={<RefreshControl refreshing={false} onRefresh={list.reload} />}
            ListEmptyComponent={<Empty text="No accounts found for these dates." />} ListFooterComponent={<Footer loading={list.more} />}
            renderItem={({ item: p }) => (
              <Card onPress={() => onOpen(p.code)}>
                <View style={st.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text style={st.title} numberOfLines={2}>{p.code}</Text>
                    {p.city || p.mobile ? <Text style={st.sub} numberOfLines={1}>{[p.city, p.mobile].filter(Boolean).join(' · ')}</Text> : null}
                  </View>
                  <Text style={[st.amount, { flexShrink: 0, paddingLeft: 6, color: p.bal > 0.004 ? Colors.green : p.bal < -0.004 ? Colors.amber : Colors.textPrimary }]}>{drcr(p.bal)}</Text>
                </View>
                {p.opening || p.dr || p.cr ? <Text style={st.sub} numberOfLines={2}>Opening {drcr(p.opening)} · Debit {money(p.dr)} · Credit {money(p.cr)}</Text> : null}
              </Card>
            )} />}
    </Screen>
  );
}

export function LedgerScreen({ code, onBack }: { code: string; onBack: () => void }) {
  const { cno, typeName, firmName } = useSession();
  const p0 = defaultPeriod();
  const [from, setFrom] = useState<string | undefined>(p0.from);
  const [to, setTo] = useState<string | undefined>(p0.to);
  const [key, setKey] = useState(p0.key);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const d = useLoad(() => { if (from && to && from > to) throw new Error('From date must be on or before To date.'); return api.ledger(cno, code, from, to); }, [cno, code, from, to]);
  const L = d.data;
  const mobile = L?.party?.mobile || L?.party?.phone1;
  const sharePdf = async () => {
    if (!L) return;
    setBusy(true); setNote(null);
    try { await shareLedgerPdf({ firm: firmName, code, ledger: L, periodLabel: '', from, to, typeName }); }
    catch { setNote('Could not create the PDF. Please try again.'); }
    setBusy(false);
  };
  const excel = async () => {
    if (!L) return;
    setBusy(true); setNote(null);
    try { await downloadLedgerExcel({ firm: firmName, code, from, to, ledger: L, typeName }); }
    catch (e) { setNote(errText(e)); }
    setBusy(false);
  };
  const chat = async () => {
    if (!L) return;
    const range = from ? `${dmy(from)} to ${to ? dmy(to) : 'today'}` : 'all entries';
    const ok = await openWhatsApp(mobile, `${firmName}\nAccount statement of ${code}\nPeriod: ${range}\nClosing balance: ${drcr(L.closing)}\n\nThank you.`);
    if (!ok) setNote('WhatsApp could not be opened on this phone.');
  };
  return (
    <Screen>
      <Header title={code} subtitle={[L?.party?.city1, mobile].filter(Boolean).join(' · ') || undefined} onBack={onBack}
        right={mobile ? <Pressable onPress={() => Linking.openURL(`tel:${mobile}`)} hitSlop={10}><Text style={{ color: Colors.white, fontWeight: '700' }}>Call</Text></Pressable> : null} />
      <PeriodChips value={{ key, label: '' }} onChange={p => { setFrom(p.from); setTo(p.to); setKey(p.key); }} />
      <DateRange from={from} to={to} onChange={(f, t) => { setFrom(f); setTo(t); setKey('custom'); }} />
      {L ? <Summary items={[{ label: 'Opening', value: drcr(L.opening) }, { label: 'Debit', value: money(L.total_dr) }, { label: 'Credit', value: money(L.total_cr) }]} /> : null}
      {L ? <Summary items={[{ label: 'Closing balance', value: drcr(L.closing), color: L.closing > 0.004 ? Colors.green : L.closing < -0.004 ? Colors.amber : undefined }]} /> : null}
      {L ? (
        <View style={st.actionRow}>
          <Pressable onPress={sharePdf} disabled={busy} style={[st.actionBtn, busy && { opacity: 0.6 }]}><Text style={st.buttonText}>{busy ? 'Preparing…' : 'Share PDF'}</Text></Pressable>
          <Pressable onPress={chat} style={st.actionBtnAlt}><Text style={st.buttonAltText}>WhatsApp</Text></Pressable>
          <Pressable onPress={excel} disabled={busy} style={[st.actionBtnAlt, busy && { opacity: 0.6 }]}><Text style={st.buttonAltText}>Excel</Text></Pressable>
        </View>
      ) : null}
      {note ? <Text style={{ color: Colors.red, textAlign: 'center', marginTop: 8 }}>{note}</Text> : null}
      {d.error ? <ErrorView message={d.error} onRetry={d.reload} /> : d.loading || !L ? <Loading /> : (
        <FlatList data={L.rows} keyExtractor={(_, i) => String(i)} refreshControl={<RefreshControl refreshing={false} onRefresh={d.reload} />}
          ListHeaderComponent={L.truncated ? <Text style={[st.sub, { margin: 12 }]}>Showing the first 5000 of {L.count} entries. Choose a shorter period to see the rest.</Text> : null}
          ListEmptyComponent={<Empty text="No entries in this period." />} ListFooterComponent={<View style={{ height: 24 }} />}
          renderItem={({ item: r }: { item: LedgerRow }) => (
            <Card>
              <View style={st.rowBetween}>
                <Text style={[st.sub, { flex: 1 }]}>{dmy(r.date)} · {typeName(r.type)} {r.type === '00' ? '' : r.vno}{r.bill_no ? ` · Bill ${r.bill_no}` : ''}</Text>
                <Text style={[st.amount, { color: r.dr ? Colors.textPrimary : Colors.green }]}>{r.dr ? `${money(r.dr)} Dr` : `${money(r.cr)} Cr`}</Text>
              </View>
              <View style={st.rowBetween}>
                <Text style={[st.sub, { flex: 1 }]} numberOfLines={2}>{r.narration ?? ''}</Text>
                <Text style={st.sub}>Bal {drcr(r.bal)}</Text>
              </View>
              {r.remark ? <Text style={[st.sub, { color: Colors.teal }]} numberOfLines={3}>{r.remark}</Text> : null}
            </Card>
          )} />
      )}
    </Screen>
  );
}
