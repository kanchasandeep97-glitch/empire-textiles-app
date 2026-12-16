import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors } from '../../theme';
import { REPORTS_LIST } from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';

export function ReportDetailScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { openPdf } = useApp();

  const report =
    REPORTS_LIST.find((r) => r.id === route.params?.reportId) ?? REPORTS_LIST[2];

  const rows = report.summaryRows ?? [];

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        title={report.title}
        eyebrow="As on 02-12-2026 · View only"
        showBack
        onBack={() => navigation.goBack()}
        rightAction="download"
        onRightAction={() =>
          openPdf({
            title: report.title,
            fileName: `${report.title.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`,
            subtitle: report.description,
            lines: rows.map((r) => ({ label: r.label, value: r.value })),
            totalLabel: report.totalLabel,
            totalValue: report.totalValue,
          })
        }
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.descCard}>
          <Text style={styles.descEyebrow}>{report.section}</Text>
          <Text style={styles.descText}>{report.description}</Text>
        </Card>

        <SectionLabel>SUMMARY ENTRIES</SectionLabel>
        <Card>
          {rows.map((row, idx) => {
            const valColor =
              row.tone === 'red'
                ? Colors.red
                : row.tone === 'green'
                  ? Colors.green
                  : row.tone === 'amber'
                    ? Colors.amber
                    : Colors.navy;
            return (
              <View
                key={idx}
                style={[styles.row, idx < rows.length - 1 && styles.divider]}
              >
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={styles.rowLabel}>{row.label}</Text>
                  <Text style={styles.rowSub}>{row.sub}</Text>
                </View>
                <Text style={[styles.rowVal, { color: valColor }]}>
                  {row.value}
                </Text>
              </View>
            );
          })}
          {report.totalLabel && report.totalValue ? (
            <View style={styles.totalBar}>
              <Text style={styles.totalLabel}>{report.totalLabel}</Text>
              <Text style={styles.totalValue}>{report.totalValue}</Text>
            </View>
          ) : null}
        </Card>

        <View style={{ marginTop: 18 }}>
          <PrimaryButton
            title="Download report PDF"
            withDownloadIcon
            onPress={() =>
              openPdf({
                title: report.title,
                fileName: `${report.title.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`,
                subtitle: report.description,
                lines: rows.map((r) => ({ label: r.label, value: r.value })),
                totalLabel: report.totalLabel,
                totalValue: report.totalValue,
              })
            }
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
  descCard: {
    padding: 16,
  },
  descEyebrow: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.teal,
    marginBottom: 4,
  },
  descText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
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
  rowLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  rowSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  rowVal: {
    fontSize: 15,
    fontWeight: '800',
  },
  totalBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  totalValue: {
    fontSize: 17,
    fontWeight: '800',
    color: Colors.navy,
  },
});
