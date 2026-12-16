import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../../theme';
import { RECEIPTS } from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import { StatusPill } from '../../components/Badges';
import { PrimaryButton } from '../../components/PrimaryButton';

export function ReceiptViewScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { role, openPdf, setRoleMenuVisible } = useApp();

  const receipt =
    RECEIPTS.find((r) => r.id === route.params?.receiptId) ?? RECEIPTS[0];

  const handleDownload = () => {
    openPdf({
      title: `Receipt ${receipt.receiptNo}`,
      fileName: `Empire_Receipt_${receipt.receiptNo}.pdf`,
      subtitle: `Received from ${receipt.partyName} · ${receipt.date}`,
      lines: [
        { label: 'Mode', value: receipt.mode },
        { label: 'Deposited in', value: receipt.depositedIn },
        { label: 'Reference no.', value: receipt.referenceNo },
        { label: 'Reconciled', value: receipt.reconciled },
        ...receipt.adjustments.map((adj) => ({
          label: `Against Bill ${adj.billNo}`,
          value: formatINR(adj.adjustedAmount),
        })),
      ],
      totalLabel: 'Amount received',
      totalValue: formatINR(receipt.amount),
    });
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        variant={role}
        title={`Receipt ${receipt.receiptNo}`}
        eyebrow={`${receipt.date} · View only`}
        showBack
        onBack={() => navigation.goBack()}
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.heroCard}>
          <Text style={styles.heroLabel}>Amount received</Text>
          <Text style={styles.heroAmount}>{formatINR(receipt.amount)}</Text>
          <Text style={styles.heroFrom}>from {receipt.partyName}</Text>
        </Card>

        <Card style={styles.detailsCard}>
          <View style={[styles.detailRow, styles.divider]}>
            <Text style={styles.dLabel}>Mode</Text>
            <Text style={styles.dValue}>{receipt.mode}</Text>
          </View>
          <View style={[styles.detailRow, styles.divider]}>
            <Text style={styles.dLabel}>Deposited in</Text>
            <Text style={styles.dValue}>{receipt.depositedIn}</Text>
          </View>
          <View style={[styles.detailRow, styles.divider]}>
            <Text style={styles.dLabel}>Reference no.</Text>
            <Text style={styles.dValue}>{receipt.referenceNo}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.dLabel}>Reconciled</Text>
            <StatusPill
              label={receipt.reconciled}
              tone={receipt.reconciled === 'PENDING' ? 'amber' : 'green'}
            />
          </View>
        </Card>

        <SectionLabel>ADJUSTED AGAINST</SectionLabel>

        <Card>
          {receipt.adjustments.map((adj, idx) => (
            <TouchableOpacity
              key={adj.billId}
              activeOpacity={0.72}
              onPress={() =>
                navigation.navigate('SalesBillView', { billId: adj.billId })
              }
              style={[
                styles.adjRow,
                idx < receipt.adjustments.length - 1 && styles.divider,
              ]}
            >
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={styles.adjTitle}>Bill {adj.billNo}</Text>
                <Text style={styles.adjSub}>
                  Bill amount {formatINR(adj.billAmount)} · balance{' '}
                  {formatINR(adj.balanceRemaining)}
                </Text>
              </View>
              <Text style={styles.adjAmount}>
                {formatINR(adj.adjustedAmount)}
              </Text>
            </TouchableOpacity>
          ))}
          <View style={styles.unadjustedRow}>
            <Text style={styles.unadjLabel}>Unadjusted</Text>
            <Text style={styles.unadjValue}>
              {formatINR(receipt.unadjusted)}
            </Text>
          </View>
        </Card>

        <View style={{ marginTop: 18 }}>
          <PrimaryButton
            title="Download receipt PDF"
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
    paddingTop: 16,
    paddingBottom: 28,
  },
  heroCard: {
    padding: 18,
    marginBottom: 14,
  },
  heroLabel: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 4,
  },
  heroAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: -0.7,
    marginBottom: 4,
  },
  heroFrom: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  detailsCard: {
    marginBottom: 2,
  },
  detailRow: {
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
  dLabel: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  dValue: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  adjRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  adjTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  adjSub: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  adjAmount: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.green,
  },
  unadjustedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  unadjLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  unadjValue: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
});
