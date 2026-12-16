import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
import { SALES_BILLS } from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';

export function SalesBillViewScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { role, openPdf, setRoleMenuVisible } = useApp();

  const billId = route.params?.billId ?? 'b-1043';
  const bill = SALES_BILLS.find((b) => b.id === billId) ?? SALES_BILLS[0];

  const handleBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate('BillsList', { initialTab: 'bills' });
    }
  };

  const handleDownload = () => {
    openPdf({
      title: `Sales bill ${bill.billNo}`,
      fileName: `Empire_Bill_${bill.billNo}.pdf`,
      subtitle: `${bill.partyName} · Date ${bill.date}`,
      lines: [
        ...bill.items.map((it) => ({
          label: `${it.name} (${it.qty} ${it.unit} × ${formatINR(it.rate)})`,
          value: formatINR(it.amount, 2),
        })),
        { label: `Discount ${bill.discountPct}%`, value: `− ${formatINR(bill.discountAmount, 2)}` },
        { label: `CGST ${bill.cgstPct}%`, value: formatINR(bill.cgstAmount, 2) },
        { label: `SGST ${bill.sgstPct}%`, value: formatINR(bill.sgstAmount, 2) },
      ],
      totalLabel: 'Bill amount',
      totalValue: formatINR(bill.billAmount),
    });
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        variant={role}
        title={`Sales bill ${bill.billNo}`}
        eyebrow={`${bill.date} · View only`}
        showBack
        onBack={handleBack}
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          activeOpacity={0.78}
          onPress={() =>
            navigation.navigate('PartyLedger', { partyId: bill.partyId })
          }
        >
          <Card style={styles.partyCard}>
            <Text style={styles.partyLabel}>Party</Text>
            <Text style={styles.partyName}>{bill.partyName}</Text>
          </Card>
        </TouchableOpacity>

        <SectionLabel style={{ marginTop: 18 }}>ITEMS</SectionLabel>

        {bill.items.map((item) => (
          <Card key={item.id} style={styles.itemCard}>
            <View style={styles.itemTop}>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemHsn}>HSN {item.hsn}</Text>
              </View>
              <Text style={styles.itemAmount}>{formatINR(item.amount)}</Text>
            </View>

            <View style={styles.statGrid}>
              <View style={[styles.statBox, { marginRight: 6 }]}>
                <Text style={styles.statLabel}>Pcs</Text>
                <Text style={styles.statValue}>{item.qty}</Text>
              </View>
              <View style={[styles.statBox, { marginHorizontal: 3 }]}>
                <Text style={styles.statLabel}>Rate</Text>
                <Text style={styles.statValue}>{formatINR(item.rate)}</Text>
              </View>
              <View style={[styles.statBox, { marginLeft: 6 }]}>
                <Text style={styles.statLabel}>Unit</Text>
                <Text style={styles.statValue}>{item.unit}</Text>
              </View>
            </View>
          </Card>
        ))}

        <Card style={styles.totalsCard}>
          <View style={styles.totalRow}>
            <Text style={styles.tLabel}>Gross amount</Text>
            <Text style={styles.tValue}>{formatINR(bill.grossAmount, 2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.tLabel}>Discount {bill.discountPct}%</Text>
            <Text style={styles.tValue}>
              − {formatINR(bill.discountAmount, 2)}
            </Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.tLabel}>Taxable value</Text>
            <Text style={styles.tValue}>{formatINR(bill.taxableValue, 2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.tLabel}>CGST {bill.cgstPct}%</Text>
            <Text style={styles.tValue}>{formatINR(bill.cgstAmount, 2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.tLabel}>SGST {bill.sgstPct}%</Text>
            <Text style={styles.tValue}>{formatINR(bill.sgstAmount, 2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.tLabel}>Round off</Text>
            <Text style={styles.tValue}>
              {bill.roundOff >= 0
                ? `+ ${formatINR(bill.roundOff, 2)}`
                : `− ${formatINR(Math.abs(bill.roundOff), 2)}`}
            </Text>
          </View>

          <View style={styles.finalDivider} />

          <View style={styles.finalRow}>
            <Text style={styles.finalLabel}>Bill amount</Text>
            <Text style={styles.finalValue}>{formatINR(bill.billAmount)}</Text>
          </View>
        </Card>

        <View style={{ marginTop: 16 }}>
          <PrimaryButton
            title="Download bill PDF"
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
  partyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  partyLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  partyName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  itemCard: {
    padding: 15,
    marginBottom: 12,
  },
  itemTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  itemName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  itemHsn: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  itemAmount: {
    fontSize: 16.5,
    fontWeight: '800',
    color: Colors.navy,
  },
  statGrid: {
    flexDirection: 'row',
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.canvas,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.divider,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 3,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  totalsCard: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginTop: 2,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  tLabel: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  tValue: {
    fontSize: 14.5,
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  finalDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 12,
  },
  finalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  finalLabel: {
    fontSize: 15.5,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  finalValue: {
    fontSize: 23,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: -0.4,
  },
});
