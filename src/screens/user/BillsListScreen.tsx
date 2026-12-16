import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../../theme';
import { RECEIPTS, SALES_BILLS } from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { FilterChips } from '../../components/FilterChips';
import { Card } from '../../components/Card';
import { StatusPill } from '../../components/Badges';

export function BillsListScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { role, setRoleMenuVisible } = useApp();
  const [tab, setTab] = useState<string>(route.params?.initialTab ?? 'bills');

  return (
    <View style={styles.screen}>
      <AppHeader
        variant={role}
        eyebrow="View only · FY 2026-27"
        title={tab === 'bills' ? 'Sales bills' : 'Receipts'}
        showBack
        onBack={() => navigation.goBack()}
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
      />

      <FilterChips
        scrollable={false}
        options={[
          { id: 'bills', label: `Sales bills · ${SALES_BILLS.length}` },
          { id: 'receipts', label: `Receipts · ${RECEIPTS.length}` },
        ]}
        activeId={tab}
        onSelect={setTab}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card>
          {tab === 'bills'
            ? SALES_BILLS.map((bill, idx) => {
                const tone =
                  bill.status === 'Overdue'
                    ? 'red'
                    : bill.status === 'Due today'
                      ? 'amber'
                      : 'teal';
                return (
                  <TouchableOpacity
                    key={bill.id}
                    activeOpacity={0.75}
                    onPress={() =>
                      navigation.navigate('SalesBillView', { billId: bill.id })
                    }
                    style={[
                      styles.row,
                      idx < SALES_BILLS.length - 1 && styles.divider,
                    ]}
                  >
                    <View style={{ flex: 1, paddingRight: 10 }}>
                      <Text style={styles.title}>
                        {bill.billNo} · {bill.partyName}
                      </Text>
                      <Text style={styles.sub}>
                        {bill.date} · {bill.items.length} item(s)
                      </Text>
                    </View>
                    <View style={styles.rightCol}>
                      <Text style={styles.amount}>{formatINR(bill.billAmount)}</Text>
                      <View style={{ marginTop: 4 }}>
                        <StatusPill label={bill.status} tone={tone} />
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })
            : RECEIPTS.map((rec, idx) => (
                <TouchableOpacity
                  key={rec.id}
                  activeOpacity={0.75}
                  onPress={() =>
                    navigation.navigate('ReceiptView', { receiptId: rec.id })
                  }
                  style={[
                    styles.row,
                    idx < RECEIPTS.length - 1 && styles.divider,
                  ]}
                >
                  <View style={{ flex: 1, paddingRight: 10 }}>
                    <Text style={styles.title}>
                      {rec.receiptNo} · {rec.partyName}
                    </Text>
                    <Text style={styles.sub}>
                      {rec.date} · {rec.mode}
                    </Text>
                  </View>
                  <View style={styles.rightCol}>
                    <Text style={[styles.amount, { color: Colors.green }]}>
                      {formatINR(rec.amount)}
                    </Text>
                    <View style={{ marginTop: 4 }}>
                      <StatusPill
                        label={rec.reconciled}
                        tone={rec.reconciled === 'PENDING' ? 'amber' : 'green'}
                      />
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
        </Card>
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  sub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  rightCol: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 15.5,
    fontWeight: '800',
    color: Colors.navy,
  },
});
