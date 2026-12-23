import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BackHandler, View } from 'react-native';
import { api, ApiError, onAuthLost, Overview, restoreSession, signOut as apiSignOut } from './api';
import { BankScreen } from './Bank';
import { BillDetailScreen, BillsScreen } from './Bills';
import Home from './Home';
import { AllAccountsScreen, LedgerScreen, PartiesScreen } from './Ledgers';
import Login from './Login';
import { MillScreen } from './Mill';
import { ErrorView, Loading, Session, SessionCtx } from './ui';

export type Route =
  | { name: 'home' }
  | { name: 'bills'; kind: 'sales' | 'grey' }
  | { name: 'bill'; type: string; vno: number }
  | { name: 'parties'; mode: 'ledger' | 'outstanding' }
  | { name: 'ledger'; code: string }
  | { name: 'bank' }
  | { name: 'mill' };

type Phase = { s: 'boot' } | { s: 'login'; notice?: string | null } | { s: 'loading' } | { s: 'error'; msg: string } | { s: 'ready'; overview: Overview };

export default function ClientApp() {
  const [phase, setPhase] = useState<Phase>({ s: 'boot' });
  const [cno, setCno] = useState<number>(0);
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }]);

  const load = useCallback(async () => {
    setPhase({ s: 'loading' });
    try {
      const o = await api.overview();
      setCno(prev => (o.firms.some(f => f.cno === prev) ? prev : o.firms[0]?.cno ?? 0));
      setStack([{ name: 'home' }]);
      setPhase({ s: 'ready', overview: o });
    } catch (e) {
      if (e instanceof ApiError && ['unauthorized', 'inactive', 'expired'].includes(e.code)) return;   // sent to the sign-in screen already
      setPhase({ s: 'error', msg: e instanceof Error ? e.message : 'Something went wrong.' });
    }
  }, []);

  useEffect(() => {
    onAuthLost(e => setPhase({ s: 'login', notice: e.message }));
    restoreSession().then(has => (has ? load() : setPhase({ s: 'login' })));
  }, [load]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) { setStack(s => s.slice(0, -1)); return true; }
      return false;
    });
    return () => sub.remove();
  }, [stack.length]);

  const push = (r: Route) => setStack(s => [...s, r]);
  const pop = () => setStack(s => (s.length > 1 ? s.slice(0, -1) : s));
  const signOut = useCallback(async () => { await apiSignOut(); setPhase({ s: 'login' }); }, []);

  const session: Session | null = useMemo(() => {
    if (phase.s !== 'ready') return null;
    const o = phase.overview;
    return { overview: o, cno, setCno, firmName: o.firms.find(f => f.cno === cno)?.firm ?? '', signOut, refresh: load,
      typeName: (t: string) => o.series[t] ?? t };
  }, [phase, cno, signOut, load]);

  if (phase.s === 'boot' || phase.s === 'loading') return <Loading />;
  if (phase.s === 'login') return <Login notice={phase.notice} onDone={load} />;
  if (phase.s === 'error') return <View style={{ flex: 1 }}><ErrorView message={phase.msg} onRetry={load} /></View>;

  const r = stack[stack.length - 1];
  return (
    <SessionCtx.Provider value={session!}>
      {r.name === 'home' ? <Home go={push} />
        : r.name === 'bills' ? <BillsScreen kind={r.kind} onBack={pop} onOpen={b => push({ name: 'bill', type: b.type, vno: b.vno })} />
        : r.name === 'bill' ? <BillDetailScreen type={r.type} vno={r.vno} onBack={pop} />
        : r.name === 'parties' && r.mode === 'ledger' ? <AllAccountsScreen onBack={pop} onOpen={code => push({ name: 'ledger', code })} />
        : r.name === 'parties' ? <PartiesScreen mode={r.mode} onBack={pop} onOpen={code => push({ name: 'ledger', code })} />
        : r.name === 'ledger' ? <LedgerScreen code={r.code} onBack={pop} />
        : r.name === 'bank' ? <BankScreen onBack={pop} />
        : <MillScreen onBack={pop} />}
    </SessionCtx.Provider>
  );
}
