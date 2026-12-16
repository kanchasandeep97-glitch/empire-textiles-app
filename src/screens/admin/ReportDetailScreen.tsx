import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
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
    REPORTS_LIST.find((r) => r.id === route.params?.reportId) ??
    REPORTS_LIST.find((r) => r.summaryRows?.length) ??
    REPORTS_LIST[0];

  const rows = report.summaryRows ?? [];
  const columns = report.columns ?? [];

  const pdfLines =
    rows.length > 0
      ? rows.map((r) => ({ label: r.label, value: r.value }))
      : columns.map((c) => ({
          label: c.caption,
          value: c.agg ? `${c.agg}${c.dec > 0 ? ` · ${c.dec}d` : ''}` : c.field || 'column',
        }));

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        title={report.title}
        eyebrow={`${report.form ?? 'UDRS'} · View only`}
        showBack
        onBack={() => navigation.goBack()}
        rightAction="download"
        onRightAction={() =>
          openPdf({
            title: report.title,
            fileName: `${report.title.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`,
            subtitle: `${report.form ?? ''} · ${report.setting ?? report.description}`,
            lines: pdfLines,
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
          <Text style={styles.descTitle}>{report.setting ?? report.title}</Text>
          <View style={styles.metaGrid}>
            <View style={styles.metaCell}>
              <Text style={styles.metaKey}>Form</Text>
              <Text style={styles.metaVal}>{report.form || '–'}</Text>
            </View>
            <View style={styles.metaCell}>
              <Text style={styles.metaKey}>Report host</Text>
              <Text style={styles.metaVal}>{report.reportForm || '–'}</Text>
            </View>
            <View style={styles.metaCell}>
              <Text style={styles.metaKey}>Source</Text>
              <Text style={styles.metaVal}>{report.recordSource || 'Default query'}</Text>
            </View>
            <View style={styles.metaCell}>
              <Text style={styles.metaKey}>Flags</Text>
              <Text style={styles.metaVal}>
                {[
                  report.summaryOnly ? 'Summary' : 'Detail',
                  report.userReport ? 'User' : 'System',
                  report.securityLevel ? `L${report.securityLevel}` : 'All',
                ].join(' · ')}
              </Text>
            </View>
          </View>
        </Card>

        {rows.length > 0 ? (
          <>
            <SectionLabel>SAMPLE SUMMARY ENTRIES (SCHEMA-ALIGNED)</SectionLabel>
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
          </>
        ) : null}

        <SectionLabel>{`CONFIGURED COLUMNS (${columns.length})`}</SectionLabel>
        <Card>
          {columns.length === 0 ? (
            <View style={styles.emptyColBox}>
              <Text style={styles.rowSub}>
                No visible column overrides found in TABLE: settings for this layout.
              </Text>
            </View>
          ) : (
            <>
              <View style={styles.colHeader}>
                <Text style={[styles.colTh, styles.colIdx]}>#</Text>
                <Text style={[styles.colTh, styles.colCap]}>Caption</Text>
                <Text style={[styles.colTh, styles.colAgg]}>Agg / Dec</Text>
              </View>
              {columns.map((col, idx) => (
                <View
                  key={`${col.caption}-${idx}`}
                  style={[styles.colRow, idx < columns.length - 1 && styles.divider]}
                >
                  <Text style={[styles.colIdxText, styles.colIdx]}>{idx + 1}</Text>
                  <View style={styles.colCap}>
                    <Text style={styles.colCapText}>{col.caption}</Text>
                    {col.field ? (
                      <Text style={styles.colFieldText} numberOfLines={1}>
                        {col.field}
                      </Text>
                    ) : null}
                  </View>
                  <View style={styles.colAgg}>
                    {col.agg ? (
                      <Text style={styles.aggBadge}>{col.agg}</Text>
                    ) : (
                      <Text style={styles.colMuted}>–</Text>
                    )}
                    {col.dec > 0 ? (
                      <Text style={styles.decText}>{col.dec} dec</Text>
                    ) : null}
                  </View>
                </View>
              ))}
            </>
          )}
        </Card>

        <View style={{ marginTop: 18 }}>
          <PrimaryButton
            title={rows.length > 0 ? 'Download report PDF' : 'Export column layout PDF'}
            withDownloadIcon
            onPress={() =>
              openPdf({
                title: report.title,
                fileName: `${report.title.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`,
                subtitle: `${report.form ?? ''} · ${columns.length} visible columns`,
                lines: pdfLines,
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
    paddingTop: 14,
    paddingBottom: 28,
  },
  descCard: {
    padding: 15,
  },
  descEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.teal,
    marginBottom: 4,
  },
  descTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: Colors.navy,
    marginBottom: 10,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  metaCell: {
    width: '47%',
  },
  metaKey: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  metaVal: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  rowLabel: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  rowSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  rowVal: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  totalBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 15,
    paddingVertical: 13,
  },
  totalLabel: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.navy,
  },
  colHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: Colors.surfaceMuted,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  colTh: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  colRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  colIdx: {
    width: 26,
  },
  colIdxText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textMuted,
  },
  colCap: {
    flex: 1,
    paddingRight: 8,
  },
  colCapText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  colFieldText: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  colAgg: {
    width: 72,
    alignItems: 'flex-end',
  },
  aggBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.tealDark,
    backgroundColor: Colors.tealSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  decText: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  colMuted: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  emptyColBox: {
    padding: 16,
  },
});
