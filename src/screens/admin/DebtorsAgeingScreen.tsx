import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
import {
  CREDITORS_AGEING_BUCKETS,
  CREDITORS_AGEING_PARTIES,
  CREDITORS_AGEING_TOTAL,
  DEBTORS_AGEING_BUCKETS,
  DEBTORS_AGEING_PARTIES,
  DEBTORS_AGEING_TOTAL,
} from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import { AgeingStackedBar } from '../../components/ProgressBar';
import { StatusPill } from '../../components/Badges';
import { useApp } from '../../context/AppContext';

export function DebtorsAgeingScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { openPdf } = useApp();

  const isCreditors = route.params?.mode === 'creditors';
  const title = isCreditors ? 'Creditors ageing' : 'Debtors ageing';
  const total = isCreditors ? CREDITORS_AGEING_TOTAL : DEBTORS_AGEING_TOTAL;
  const buckets = isCreditors ? CREDITORS_AGEING_BUCKETS : DEBTORS_AGEING_BUCKETS;
  const parties = isCreditors ? CREDITORS_AGEING_PARTIES : DEBTORS_AGEING_PARTIES;

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        title={title}
        eyebrow="As on 02-12-2026"
        showBack
        onBack={() => navigation.goBack()}
        rightAction="download"
        onRightAction={() =>
          openPdf({
            title: `${title} report`,
            fileName: `${isCreditors ? 'Creditors' : 'Debtors'}_Ageing_02-12-2026.pdf`,
            subtitle: 'Bucket-wise outstanding analysis as on 02-12-2026',
            lines: buckets.map((b) => ({ label: b.label, value: formatINR(b.amount) })),
            totalLabel: isCreditors ? 'Total payable' : 'Total outstanding',
            totalValue: formatINR(total),
          })
        }
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>
            {isCreditors ? 'Total payable' : 'Total outstanding'}
          </Text>
          <Text style={styles.summaryAmount}>{formatINR(total)}</Text>

          <View style={styles.barWrap}>
            <AgeingStackedBar buckets={buckets} total={total} />
          </View>

          <View style={styles.legend}>
            {buckets.map((bucket) => (
              <View key={bucket.id} style={styles.legendRow}>
                <View style={styles.legendLeft}>
                  <View
                    style={[styles.dot, { backgroundColor: bucket.color }]}
                  />
                  <Text style={styles.legendLabel}>{bucket.label}</Text>
                </View>
                <Text style={styles.legendAmount}>{formatINR(bucket.amount)}</Text>
              </View>
            ))}
          </View>
        </Card>

        <SectionLabel right="Avg. days outstanding">BY PARTY</SectionLabel>

        <Card>
          {parties.map((party, idx) => (
            <TouchableOpacity
              key={party.partyId}
              activeOpacity={0.72}
              onPress={() =>
                navigation.navigate('PartyLedger', { partyId: party.partyId })
              }
              style={[
                styles.partyRow,
                idx < parties.length - 1 && styles.rowDivider,
              ]}
            >
              <View style={styles.partyText}>
                <Text style={styles.partyName}>{party.name}</Text>
                <Text style={styles.partyAmount}>{formatINR(party.amount)}</Text>
              </View>
              <StatusPill label={`${party.avgDays} days`} tone={party.tone} />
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
    paddingTop: 16,
    paddingBottom: 28,
  },
  summaryCard: {
    padding: 18,
  },
  summaryLabel: {
    fontSize: 13.5,
    fontWeight: '500',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: -0.7,
    marginBottom: 14,
  },
  barWrap: {
    marginBottom: 16,
  },
  legend: {
    gap: 9,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 1,
  },
  legendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 3.5,
    marginRight: 10,
  },
  legendLabel: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  legendAmount: {
    fontSize: 14.5,
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  partyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  partyText: {
    flex: 1,
    paddingRight: 10,
  },
  partyName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  partyAmount: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
});
