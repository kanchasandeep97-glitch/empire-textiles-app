import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
import { REPORTS_LIST } from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { SearchBar } from '../../components/SearchBar';
import { FilterChips, ChipOption } from '../../components/FilterChips';
import { Card, SectionLabel } from '../../components/Card';
import { ChevronRightIcon } from '../../components/Icons';
import { ReportItem } from '../../types';

const SHORT_LABELS: Record<string, string> = {
  ALL: 'All',
  'OUTSTANDING & PAYMENT REPORTS': 'Outstanding',
  'LEDGERS & AGEING': 'Ledgers',
  'GST & COMPLIANCE': 'GST',
  'SALES, DISPATCH & INVENTORY': 'Sales',
  'STOCK & PRICE LISTS': 'Stock',
  'GREY, MILLS & ORDERS': 'Mills & Grey',
  'MILL RECEIPT & COSTING': 'Costing',
  'DOCUMENTS & COVERING LETTERS': 'Docs',
  'MASTERS & QUICK REPORTS': 'Masters',
  'AUDIT & USER WORK': 'Audit',
};

export function ReportsScreen() {
  const navigation = useNavigation<any>();
  const { setRoleMenuVisible } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('ALL');

  const chips = useMemo<ChipOption[]>(() => {
    const counts = new Map<string, number>();
    for (const r of REPORTS_LIST) {
      counts.set(r.section, (counts.get(r.section) ?? 0) + 1);
    }
    const opts: ChipOption[] = [{ id: 'ALL', label: `All (${REPORTS_LIST.length})` }];
    for (const [sec, cnt] of counts.entries()) {
      opts.push({ id: sec, label: `${SHORT_LABELS[sec] ?? sec} (${cnt})` });
    }
    return opts;
  }, []);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = REPORTS_LIST.filter((r) => {
      if (category !== 'ALL' && r.section !== category) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.section.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        (r.form ?? '').toLowerCase().includes(q) ||
        (r.setting ?? '').toLowerCase().includes(q) ||
        (r.recordSource ?? '').toLowerCase().includes(q) ||
        (r.columns ?? []).some((c) => c.caption.toLowerCase().includes(q))
      );
    });
    const map = new Map<string, ReportItem[]>();
    for (const item of filtered) {
      const list = map.get(item.section) ?? [];
      list.push(item);
      map.set(item.section, list);
    }
    return Array.from(map.entries());
  }, [query, category]);

  const totalShown = sections.reduce((sum, [, items]) => sum + items.length, 0);

  const handlePress = (report: ReportItem) => {
    if (report.target === 'DebtorsAgeing') {
      navigation.navigate('DebtorsAgeing', { mode: 'debtors' });
    } else if (report.target === 'CreditorsAgeing') {
      navigation.navigate('DebtorsAgeing', { mode: 'creditors' });
    } else if (report.target === 'PartyLedger') {
      navigation.navigate('PartyLedger', { partyId: 'p-sgf' });
    } else {
      navigation.navigate('ReportDetail', { reportId: report.id });
    }
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        eyebrow={`${REPORTS_LIST.length} UDRS reports · Empire settings`}
        title="Reports"
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
        bottomSlot={
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search 126 reports, forms or columns"
            variant="admin"
          />
        }
      />

      <FilterChips
        options={chips}
        activeId={category}
        onSelect={setCategory}
        scrollable
        horizontalPadding={16}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.countMeta}>
          Showing {totalShown} of {REPORTS_LIST.length} report definitions
        </Text>

        {sections.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No reports found for “{query}”.</Text>
          </View>
        ) : (
          sections.map(([sectionTitle, items], sIdx) => (
            <View key={sectionTitle}>
              <SectionLabel style={sIdx === 0 ? { marginTop: 4 } : undefined}>
                {`${sectionTitle} · ${items.length}`}
              </SectionLabel>
              <Card>
                {items.map((report, idx) => {
                  const colCount = report.columns?.length ?? 0;
                  return (
                    <TouchableOpacity
                      key={report.id}
                      activeOpacity={0.72}
                      onPress={() => handlePress(report)}
                      style={[
                        styles.row,
                        idx < items.length - 1 && styles.rowDivider,
                      ]}
                    >
                      <View style={styles.rowMain}>
                        <View style={styles.titleRow}>
                          <Text style={styles.rowTitle} numberOfLines={2}>
                            {report.title}
                          </Text>
                        </View>
                        <View style={styles.metaRow}>
                          <Text style={styles.formTag} numberOfLines={1}>
                            {report.form ?? report.section}
                          </Text>
                          {colCount > 0 ? (
                            <Text style={styles.colBadge}>{colCount} cols</Text>
                          ) : null}
                          {report.summaryOnly ? (
                            <Text style={[styles.colBadge, styles.sumBadge]}>SUM</Text>
                          ) : null}
                          {report.userReport ? (
                            <Text style={[styles.colBadge, styles.userBadge]}>USER</Text>
                          ) : null}
                          {report.summaryRows ? (
                            <Text style={[styles.colBadge, styles.sampleBadge]}>SAMPLE</Text>
                          ) : null}
                        </View>
                      </View>
                      <ChevronRightIcon size={18} color={Colors.textMuted} />
                    </TouchableOpacity>
                  );
                })}
              </Card>
            </View>
          ))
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
  content: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 28,
  },
  countMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  rowMain: {
    flex: 1,
    paddingRight: 10,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    flexShrink: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 4,
    gap: 6,
  },
  formTag: {
    fontSize: 11.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  colBadge: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.tealDark,
    backgroundColor: Colors.tealSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  sumBadge: {
    color: Colors.amber,
    backgroundColor: Colors.amberSoft,
  },
  userBadge: {
    color: Colors.navy,
    backgroundColor: '#E5E8EE',
  },
  sampleBadge: {
    color: Colors.green,
    backgroundColor: '#E4F3EA',
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14.5,
    color: Colors.textMuted,
  },
});
