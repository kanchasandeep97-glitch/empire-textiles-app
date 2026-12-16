import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
import { useApp } from '../../context/AppContext';
import { SALES_BILLS } from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { AppHeader } from '../../components/AppHeader';
import { Card } from '../../components/Card';
import { BillIcon, LedgerIcon, TruckIcon, WalletIcon } from '../../components/Icons';

const DUE_TODAY_IDS = ['b-1034', 'b-1029', 'b-0987'];

export function UserHomeScreen() {
  const navigation = useNavigation<any>();
  const { firm, userName, setRoleMenuVisible, signOut } = useApp();

  const dueTodayBills = DUE_TODAY_IDS.map((id) =>
    SALES_BILLS.find((b) => b.id === id)
  ).filter(Boolean) as typeof SALES_BILLS;

  const displayName = userName === 'Admin' || userName === 'Arvind' ? 'Ravi Swami' : userName;

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="user"
        eyebrow={`${firm} · Main godown`}
        title={`Hello, ${displayName}`}
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
        rightAction="logout"
        onRightAction={signOut}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.tileRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={[styles.tile, styles.tilePrimary, styles.tileLeft]}
            onPress={() => navigation.navigate('Bills')}
          >
            <BillIcon size={24} color={Colors.white} strokeWidth={2} />
            <Text style={styles.tileTextWhite}>Sales bills</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.82}
            style={[styles.tile, styles.tileWhite, styles.tileRight]}
            onPress={() =>
              navigation.navigate('ReceiptView', { receiptId: 'r-3318' })
            }
          >
            <WalletIcon size={24} color={Colors.teal} strokeWidth={2} />
            <Text style={styles.tileTextDark}>Receipts</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.tileRow, { marginTop: 12 }]}>
          <TouchableOpacity
            activeOpacity={0.82}
            style={[styles.tile, styles.tileWhite, styles.tileLeft]}
            onPress={() => navigation.navigate('Ledger')}
          >
            <LedgerIcon size={24} color={Colors.teal} strokeWidth={2} />
            <Text style={styles.tileTextDark}>Party ledger</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.82}
            style={[styles.tile, styles.tileWhite, styles.tileRight]}
            onPress={() => navigation.navigate('Dispatch')}
          >
            <TruckIcon size={24} color={Colors.teal} strokeWidth={2} />
            <Text style={styles.tileTextDark}>Dispatch</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>MY DAY</Text>
        <View style={styles.dayRow}>
          <View style={[styles.dayCard, { marginRight: 6 }]}>
            <Text style={styles.dayValue}>12</Text>
            <Text style={styles.dayLabel}>Bills made</Text>
          </View>
          <View style={[styles.dayCard, { marginHorizontal: 4 }]}>
            <Text style={styles.dayValue}>₹1.1L</Text>
            <Text style={styles.dayLabel}>Received</Text>
          </View>
          <View style={[styles.dayCard, { marginLeft: 6 }]}>
            <Text style={styles.dayValue}>7</Text>
            <Text style={styles.dayLabel}>Orders to bill</Text>
          </View>
        </View>

        <View style={styles.dueHeaderRow}>
          <Text style={styles.sectionTitleNoMargin}>DUE TODAY</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('BillsList', { initialTab: 'bills' })}
            hitSlop={8}
          >
            <Text style={styles.viewAll}>View all</Text>
          </TouchableOpacity>
        </View>

        <Card>
          {dueTodayBills.map((bill, idx) => {
            const overdue = bill.status === 'Overdue';
            return (
              <TouchableOpacity
                key={bill.id}
                activeOpacity={0.72}
                onPress={() =>
                  navigation.navigate('SalesBillView', { billId: bill.id })
                }
                style={[
                  styles.dueRow,
                  idx < dueTodayBills.length - 1 && styles.divider,
                ]}
              >
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={styles.dueParty}>{bill.partyName}</Text>
                  <Text
                    style={[
                      styles.dueMeta,
                      overdue && { color: Colors.red, fontWeight: '600' },
                    ]}
                  >
                    Bill {bill.billNo} · {bill.statusNote ?? 'due today'}
                  </Text>
                </View>
                <Text style={styles.dueAmount}>{formatINR(bill.billAmount)}</Text>
              </TouchableOpacity>
            );
          })}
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
    paddingTop: 18,
    paddingBottom: 28,
  },
  tileRow: {
    flexDirection: 'row',
  },
  tile: {
    flex: 1,
    height: 112,
    borderRadius: Radius.xl,
    padding: 18,
    justifyContent: 'space-between',
  },
  tileLeft: {
    marginRight: 6,
  },
  tileRight: {
    marginLeft: 6,
  },
  tilePrimary: {
    backgroundColor: Colors.teal,
  },
  tileWhite: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tileTextWhite: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  tileTextDark: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  sectionTitle: {
    fontSize: 12.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.sectionLabel,
    marginTop: 22,
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  sectionTitleNoMargin: {
    fontSize: 12.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.sectionLabel,
  },
  dayRow: {
    flexDirection: 'row',
  },
  dayCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 13,
    paddingVertical: 15,
  },
  dayValue: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  dayLabel: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  dueHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  viewAll: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.teal,
  },
  dueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  dueParty: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  dueMeta: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  dueAmount: {
    fontSize: 16.5,
    fontWeight: '800',
    color: Colors.navy,
  },
});
