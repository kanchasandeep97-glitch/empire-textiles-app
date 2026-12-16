import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
import { PARTIES } from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { SearchBar } from '../../components/SearchBar';
import { FilterChips } from '../../components/FilterChips';
import { GradeBadge } from '../../components/Badges';
import { CreditProgressBar } from '../../components/ProgressBar';

const CHIPS = [
  { id: 'All', label: 'All' },
  { id: 'Debtor', label: 'Debtors' },
  { id: 'Creditor', label: 'Creditors' },
  { id: 'Mill', label: 'Mills' },
  { id: 'Broker', label: 'Brokers' },
];

export function PartiesScreen() {
  const navigation = useNavigation<any>();
  const { setRoleMenuVisible, openPdf } = useApp();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PARTIES.filter((p) => {
      const matchType = filter === 'All' || p.type === filter;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.gstin.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [query, filter]);

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        title="Parties"
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
        rightAction="download"
        onRightAction={() =>
          openPdf({
            title: 'Party master & balances',
            fileName: 'Empire_Parties_02-12-2026.pdf',
            subtitle: `${filtered.length} parties (${filter})`,
            lines: filtered.slice(0, 6).map((p) => ({
              label: `${p.name} (${p.city})`,
              value: `${formatINR(p.balance)} ${p.balanceSide}`,
            })),
          })
        }
        bottomSlot={
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search name, city or GSTIN"
            variant="admin"
          />
        }
      />

      <FilterChips
        options={CHIPS}
        activeId={filter}
        onSelect={setFilter}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No parties match “{query}”.</Text>
          </View>
        ) : (
          filtered.map((party) => {
            const pct = Math.round((party.balance / party.creditLimit) * 100);
            const overLimit = party.balance > party.creditLimit;
            return (
              <TouchableOpacity
                key={party.id}
                activeOpacity={0.78}
                style={styles.partyCard}
                onPress={() =>
                  navigation.navigate('PartyLedger', { partyId: party.id })
                }
              >
                <View style={styles.cardTop}>
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={styles.name}>{party.name}</Text>
                    <Text style={styles.meta}>
                      {party.city} · Broker: {party.broker}
                    </Text>
                  </View>
                  <GradeBadge grade={party.grade} />
                </View>

                <View style={styles.amountRow}>
                  <Text style={styles.outLabel}>
                    Outstanding ({party.balanceSide})
                  </Text>
                  <Text style={styles.amount}>{formatINR(party.balance)}</Text>
                </View>

                <CreditProgressBar
                  percent={overLimit ? 100 : pct}
                  overLimit={overLimit}
                  height={6}
                />

                <Text
                  style={[
                    styles.limitText,
                    overLimit && { color: Colors.red, fontWeight: '600' },
                  ]}
                >
                  {overLimit
                    ? `Over the ${formatINR(party.creditLimit)} credit limit`
                    : `${pct}% of ${formatINR(party.creditLimit)} credit limit`}
                </Text>
              </TouchableOpacity>
            );
          })
        )}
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  partyCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  name: {
    fontSize: 16.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  meta: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 3,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  outLabel: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  amount: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: -0.3,
  },
  limitText: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: Colors.textMuted,
    fontSize: 14.5,
  },
});
