import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
import { DISPATCH_ITEMS } from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { FilterChips } from '../../components/FilterChips';
import { StatusPill } from '../../components/Badges';
import { DispatchStepBar } from '../../components/ProgressBar';
import { PrimaryButton } from '../../components/PrimaryButton';
import { DispatchTab } from '../../types';

const DISPATCH_TABS: { id: DispatchTab; label: string }[] = [
  { id: 'to_pack', label: 'To pack · 5' },
  { id: 'in_transit', label: 'In transit · 8' },
  { id: 'delivered', label: 'Delivered' },
];

export function DispatchTrackingScreen() {
  const navigation = useNavigation<any>();
  const { openPdf, setRoleMenuVisible } = useApp();
  const [activeTab, setActiveTab] = useState<DispatchTab>('in_transit');

  const items = useMemo(
    () => DISPATCH_ITEMS.filter((d) => d.tabGroup === activeTab),
    [activeTab]
  );

  const handleDownload = () => {
    openPdf({
      title: 'Dispatch tracking list',
      fileName: `Empire_Dispatch_${activeTab}.pdf`,
      subtitle: `Lorry receipts & e-way bills · 02-12-2026`,
      lines: items.map((d) => ({
        label: `${d.partyName} (${d.billNo})`,
        value: `LR: ${d.lrNo} · ${d.parcels} parcels`,
      })),
    });
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="user"
        eyebrow="Lorry receipts and e-way bills · View only"
        title="Dispatch"
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
        rightAction="download"
        onRightAction={handleDownload}
      />

      <FilterChips
        options={DISPATCH_TABS}
        activeId={activeTab}
        onSelect={(id) => setActiveTab(id as DispatchTab)}
        scrollable={false}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item) => {
          const badgeTone =
            item.status === 'DELIVERED'
              ? 'green'
              : item.status === 'PACKED' || item.status === 'TO PACK'
                ? 'amber'
                : 'teal';
          const ewayColor =
            item.ewayBill === 'Generated'
              ? Colors.green
              : item.ewayBill === 'Pending'
                ? Colors.amber
                : Colors.textSecondary;

          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              style={styles.card}
              onPress={() =>
                navigation.navigate('Bills', {
                  screen: 'SalesBillView',
                  params: { billId: item.billId },
                })
              }
            >
              <View style={styles.topRow}>
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={styles.partyName}>{item.partyName}</Text>
                  <Text style={styles.billMeta}>
                    Bill {item.billNo} · {item.city}
                  </Text>
                </View>
                <StatusPill label={item.status} tone={badgeTone} />
              </View>

              <View style={styles.barWrap}>
                <DispatchStepBar
                  steps={item.progressSteps}
                  isDelivered={item.status === 'DELIVERED'}
                />
              </View>

              <View style={styles.gridRow}>
                <View style={[styles.gridCell, { marginRight: 10 }]}>
                  <Text style={styles.cellLabel}>Transport</Text>
                  <Text style={styles.cellValue}>{item.transport}</Text>
                </View>
                <View style={styles.gridCell}>
                  <Text style={styles.cellLabel}>LR no.</Text>
                  <Text
                    style={[
                      styles.cellValue,
                      item.lrMissing && { color: Colors.amber },
                    ]}
                  >
                    {item.lrNo}
                  </Text>
                </View>
              </View>

              <View style={[styles.gridRow, { marginTop: 12 }]}>
                <View style={[styles.gridCell, { marginRight: 10 }]}>
                  <Text style={styles.cellLabel}>Parcels</Text>
                  <Text style={styles.cellValue}>{item.parcels}</Text>
                </View>
                <View style={styles.gridCell}>
                  <Text style={styles.cellLabel}>E-way bill</Text>
                  <Text style={[styles.cellValue, { color: ewayColor }]}>
                    {item.ewayBill}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={{ marginTop: 4 }}>
          <PrimaryButton
            title="Download dispatch list PDF"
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
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    marginBottom: 13,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  partyName: {
    fontSize: 16.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  billMeta: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  barWrap: {
    marginBottom: 14,
  },
  gridRow: {
    flexDirection: 'row',
  },
  gridCell: {
    flex: 1,
  },
  cellLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  cellValue: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
});
