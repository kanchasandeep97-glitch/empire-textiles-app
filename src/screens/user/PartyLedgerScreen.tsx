import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../../theme';
import { LEDGER_BY_PARTY, PARTIES } from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { FilterChips } from '../../components/FilterChips';
import { Card } from '../../components/Card';
import { CreditProgressBar } from '../../components/ProgressBar';
import { PrimaryButton } from '../../components/PrimaryButton';

const LEDGER_FILTERS = [
  { id: 'all', label: 'All entries' },
  { id: 'bills', label: 'Bills' },
  { id: 'receipts', label: 'Receipts' },
  { id: 'pending', label: 'Pending bills' },
];

export function PartyLedgerScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { role, openPdf } = useApp();
  const [filter, setFilter] = useState('all');

  const partyId = route.params?.partyId ?? 'p-sgf';
  const party = PARTIES.find((p) => p.id === partyId) ?? PARTIES[0];

  const ledgerData = LEDGER_BY_PARTY[party.id] ?? {
    broughtForward: Math.round(party.balance * 0.72),
    entries: [
      {
        id: 'gen-1',
        date: '19 Nov',
        title: party.balanceSide === 'Dr' ? 'Sales bill S-1028' : 'Purchase bill P-412',
        subtitle: `Balance ${formatINR(party.balance)} ${party.balanceSide}`,
        amount: Math.round(party.balance * 0.28),
        kind: 'bill' as const,
        direction: party.balanceSide === 'Dr' ? ('dr' as const) : ('cr' as const),
        refId: 'b-1043',
        isPending: true,
      },
    ],
  };

  const pct = Math.round((party.balance / party.creditLimit) * 100);
  const overLimit = party.balance > party.creditLimit;

  const filteredEntries = useMemo(() => {
    if (filter === 'bills') return ledgerData.entries.filter((e) => e.kind === 'bill');
    if (filter === 'receipts') return ledgerData.entries.filter((e) => e.kind === 'receipt');
    if (filter === 'pending') return ledgerData.entries.filter((e) => e.isPending);
    return ledgerData.entries;
  }, [filter, ledgerData.entries]);

  const handleDownload = () => {
    openPdf({
      title: `${party.name} ledger`,
      fileName: `Ledger_${party.name.replace(/\s+/g, '_')}.pdf`,
      subtitle: `${party.city} · 01-04-2026 to 02-12-2026`,
      lines: [
        { label: 'Brought forward', value: `${formatINR(ledgerData.broughtForward)} ${party.balanceSide}` },
        ...filteredEntries.map((e) => ({
          label: `${e.date} · ${e.title}`,
          value: `${e.direction === 'dr' ? '+' : '−'} ${formatINR(e.amount)}`,
        })),
      ],
      totalLabel: 'Closing balance',
      totalValue: `${formatINR(party.balance)} ${party.balanceSide}`,
    });
  };

  const isAdmin = role === 'admin';
  return (
    <View style={styles.screen}>
      <AppHeader
        variant={role}
        title={party.name}
        eyebrow={`${party.city} · 01-04-2026 to 02-12-2026`}
        showBack
        onBack={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.navigate('Home');
          }
        }}
        rightAction="download"
        onRightAction={handleDownload}
        bottomSlot={
          <View>
            <View style={styles.balRow}>
              <Text
                style={[
                  styles.balLabel,
                  isAdmin && { color: Colors.navyMutedText },
                ]}
              >
                Closing balance
              </Text>
              <Text style={styles.balValue}>
                {formatINR(party.balance)} {party.balanceSide}
              </Text>
            </View>
            <View style={styles.barWrap}>
              <CreditProgressBar
                percent={overLimit ? 100 : pct}
                trackColor={isAdmin ? Colors.navySoft : Colors.tealTrack}
                fillColor={overLimit ? Colors.red : Colors.amberBar}
                height={6}
              />
            </View>
            <Text
              style={[
                styles.creditCaption,
                isAdmin && { color: Colors.navyMutedText },
              ]}
            >
              {overLimit
                ? `Over the ${formatINR(party.creditLimit)} credit limit`
                : `${pct}% of ${formatINR(party.creditLimit)} credit limit`}
            </Text>
          </View>
        }
      />

      <FilterChips
        options={LEDGER_FILTERS}
        activeId={filter}
        onSelect={setFilter}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card>
          <View style={styles.bfRow}>
            <Text style={styles.bfLabel}>Brought forward</Text>
            <Text style={styles.bfValue}>
              {formatINR(ledgerData.broughtForward)} {party.balanceSide}
            </Text>
          </View>

          {filteredEntries.map((entry, idx) => {
            const isDebit = entry.direction === 'dr';
            return (
              <TouchableOpacity
                key={entry.id}
                activeOpacity={entry.refId ? 0.72 : 1}
                onPress={() => {
                  if (entry.kind === 'bill' && entry.refId) {
                    navigation.navigate('SalesBillView', { billId: entry.refId });
                  } else if (entry.kind === 'receipt' && entry.refId) {
                    navigation.navigate('ReceiptView', { receiptId: entry.refId });
                  }
                }}
                style={[
                  styles.entryRow,
                  idx < filteredEntries.length - 1 && styles.divider,
                ]}
              >
                <Text style={styles.entryDate}>{entry.date}</Text>
                <View style={styles.entryMiddle}>
                  <Text style={styles.entryTitle}>{entry.title}</Text>
                  <Text style={styles.entrySub}>{entry.subtitle}</Text>
                </View>
                <Text
                  style={[
                    styles.entryAmount,
                    { color: isDebit ? Colors.red : Colors.green },
                  ]}
                >
                  {isDebit ? '+ ' : '− '}
                  {formatINR(entry.amount)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </Card>

        <View style={{ marginTop: 18 }}>
          <PrimaryButton
            title="Download ledger PDF"
            withDownloadIcon
            onPress={handleDownload}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  balRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  balLabel: {
    fontSize: 13.5,
    color: Colors.tealMutedText,
    fontWeight: '500',
  },
  balValue: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -0.4,
  },
  barWrap: {
    marginTop: 10,
    marginBottom: 8,
  },
  creditCaption: {
    fontSize: 12.5,
    color: Colors.tealMutedText,
    fontWeight: '500',
  },
  bfRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  bfLabel: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  bfValue: {
    fontSize: 14.5,
    color: Colors.navy,
    fontWeight: '800',
  },
  entryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  entryDate: {
    width: 54,
    fontSize: 12.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  entryMiddle: {
    flex: 1,
    paddingRight: 8,
  },
  entryTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  entrySub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  entryAmount: {
    fontSize: 15,
    fontWeight: '800',
  },
});
