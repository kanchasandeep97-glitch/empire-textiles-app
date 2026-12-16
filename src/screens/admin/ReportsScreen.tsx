import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors } from '../../theme';
import { REPORTS_LIST } from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { SearchBar } from '../../components/SearchBar';
import { Card, SectionLabel } from '../../components/Card';
import { ChevronRightIcon } from '../../components/Icons';
import { ReportItem } from '../../types';

export function ReportsScreen() {
  const navigation = useNavigation<any>();
  const { setRoleMenuVisible } = useApp();
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = REPORTS_LIST.filter(
      (r) =>
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.section.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
    const map = new Map<string, ReportItem[]>();
    for (const item of filtered) {
      const list = map.get(item.section) ?? [];
      list.push(item);
      map.set(item.section, list);
    }
    return Array.from(map.entries());
  }, [query]);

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
        title="Reports"
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
        bottomSlot={
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search reports"
            variant="admin"
          />
        }
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {sections.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No reports found for “{query}”.</Text>
          </View>
        ) : (
          sections.map(([sectionTitle, items], sIdx) => (
            <View key={sectionTitle}>
              <SectionLabel style={sIdx === 0 ? { marginTop: 6 } : undefined}>
                {sectionTitle}
              </SectionLabel>
              <Card>
                {items.map((report, idx) => (
                  <TouchableOpacity
                    key={report.id}
                    activeOpacity={0.72}
                    onPress={() => handlePress(report)}
                    style={[
                      styles.row,
                      idx < items.length - 1 && styles.rowDivider,
                    ]}
                  >
                    <Text style={styles.rowTitle}>{report.title}</Text>
                    <ChevronRightIcon size={18} color={Colors.textMuted} />
                  </TouchableOpacity>
                ))}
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
    paddingTop: 12,
    paddingBottom: 28,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  rowTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
    flex: 1,
    paddingRight: 10,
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
