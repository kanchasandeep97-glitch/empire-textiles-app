import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Radius } from '../../theme';
import { useApp } from '../../context/AppContext';
import { ATTENTION_ITEMS, RECENT_ACTIVITIES } from '../../data/dummyData';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import {
  AlertTriangleIcon,
  BankIcon,
  BillIcon,
  ClockIcon,
  CloseIcon,
} from '../../components/Icons';
import { AttentionItem } from '../../types';

export function DashboardScreen() {
  const navigation = useNavigation<any>();
  const { firm, financialYear, setRoleMenuVisible } = useApp();
  const [selectedAttention, setSelectedAttention] = useState<AttentionItem | null>(null);
  const [alertsOpen, setAlertsOpen] = useState(false);

  const renderAttentionIcon = (item: AttentionItem) => {
    const bg =
      item.tone === 'red'
        ? Colors.redSoft
        : item.tone === 'amber'
          ? Colors.amberSoft
          : Colors.tealSoft;
    const fg =
      item.tone === 'red'
        ? Colors.red
        : item.tone === 'amber'
          ? Colors.amber
          : Colors.teal;

    return (
      <View style={[styles.attentionIcon, { backgroundColor: bg }]}>
        {item.icon === 'clock' ? (
          <ClockIcon size={20} color={fg} />
        ) : item.icon === 'alert' ? (
          <AlertTriangleIcon size={20} color={fg} />
        ) : item.icon === 'doc' ? (
          <BillIcon size={20} color={fg} />
        ) : (
          <BankIcon size={20} color={fg} />
        )}
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        eyebrow={`${firm} · FY ${financialYear}`}
        title="Dashboard"
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
        rightAction="bell"
        onRightAction={() => setAlertsOpen(true)}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.kpiRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.kpiCard, styles.kpiLeft]}
            onPress={() => navigation.navigate('BillsList', { initialTab: 'bills' })}
          >
            <Text style={styles.kpiLabel}>Sales today</Text>
            <Text style={styles.kpiValue}>₹4,82,500</Text>
            <Text style={styles.kpiLink}>14 bills</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.kpiCard, styles.kpiRight]}
            onPress={() => navigation.navigate('BillsList', { initialTab: 'receipts' })}
          >
            <Text style={styles.kpiLabel}>Receipts today</Text>
            <Text style={styles.kpiValue}>₹2,10,000</Text>
            <Text style={styles.kpiLink}>6 receipts</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.kpiRow, { marginTop: 12 }]}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.kpiCard, styles.kpiLeft]}
            onPress={() => navigation.navigate('DebtorsAgeing', { mode: 'debtors' })}
          >
            <Text style={styles.kpiLabel}>Debtors outstanding</Text>
            <Text style={styles.kpiValue}>₹58,40,200</Text>
            <Text style={styles.kpiLink}>View ageing</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.kpiCard, styles.kpiRight]}
            onPress={() => navigation.navigate('DebtorsAgeing', { mode: 'creditors' })}
          >
            <Text style={styles.kpiLabel}>Creditors payable</Text>
            <Text style={styles.kpiValue}>₹31,12,800</Text>
            <Text style={styles.kpiMuted}>Mills & suppliers</Text>
          </TouchableOpacity>
        </View>

        <SectionLabel>NEEDS ATTENTION</SectionLabel>
        <Card>
          {ATTENTION_ITEMS.map((item, idx) => {
            const countColor =
              item.tone === 'red'
                ? Colors.red
                : item.tone === 'amber'
                  ? Colors.amber
                  : Colors.teal;
            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => setSelectedAttention(item)}
                style={[
                  styles.attentionRow,
                  idx < ATTENTION_ITEMS.length - 1 && styles.rowDivider,
                ]}
              >
                {renderAttentionIcon(item)}
                <View style={styles.rowTextWrap}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSubtitle}>{item.subtitle}</Text>
                </View>
                <Text style={[styles.attentionCount, { color: countColor }]}>
                  {item.count}
                </Text>
              </TouchableOpacity>
            );
          })}
        </Card>

        <SectionLabel>RECENT ACTIVITY</SectionLabel>
        <Card>
          {RECENT_ACTIVITIES.map((act, idx) => (
            <TouchableOpacity
              key={act.id}
              activeOpacity={0.7}
              onPress={() => {
                if (act.targetType === 'bill' && act.targetId) {
                  navigation.navigate('SalesBillView', { billId: act.targetId });
                } else if (act.targetType === 'receipt' && act.targetId) {
                  navigation.navigate('ReceiptView', { receiptId: act.targetId });
                } else {
                  setAlertsOpen(true);
                }
              }}
              style={[
                styles.activityRow,
                idx < RECENT_ACTIVITIES.length - 1 && styles.rowDivider,
              ]}
            >
              <Text style={styles.activityText} numberOfLines={1}>
                {act.text}
              </Text>
              <Text style={styles.activityTime}>{act.time}</Text>
            </TouchableOpacity>
          ))}
        </Card>
      </ScrollView>

      <Modal
        visible={!!selectedAttention}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedAttention(null)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setSelectedAttention(null)}
        >
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            <View style={styles.sheetHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.sheetTitle}>{selectedAttention?.title}</Text>
                <Text style={styles.sheetSub}>
                  {selectedAttention?.subtitle} · {selectedAttention?.count} items
                </Text>
              </View>
              <TouchableOpacity onPress={() => setSelectedAttention(null)} hitSlop={8}>
                <CloseIcon size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            {selectedAttention?.detailRows.map((d, i) => (
              <View
                key={i}
                style={[
                  styles.detailRow,
                  i < (selectedAttention?.detailRows.length ?? 0) - 1 &&
                    styles.rowDivider,
                ]}
              >
                <View style={{ flex: 1, paddingRight: 10 }}>
                  <Text style={styles.detailTitle}>{d.label}</Text>
                  <Text style={styles.detailMeta}>{d.meta}</Text>
                </View>
                {d.amount ? (
                  <Text style={styles.detailAmount}>{d.amount}</Text>
                ) : null}
              </View>
            ))}
            <TouchableOpacity
              style={styles.sheetBtn}
              onPress={() => setSelectedAttention(null)}
            >
              <Text style={styles.sheetBtnText}>Done</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal
        visible={alertsOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setAlertsOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setAlertsOpen(false)}>
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Notifications</Text>
              <TouchableOpacity onPress={() => setAlertsOpen(false)} hitSlop={8}>
                <CloseIcon size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <View style={[styles.detailRow, styles.rowDivider]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailTitle}>Om Textiles crossed credit limit</Text>
                <Text style={styles.detailMeta}>₹6,10,800 Dr vs ₹6,00,000 limit</Text>
              </View>
              <Text style={styles.activityTime}>10:22</Text>
            </View>
            <View style={[styles.detailRow, styles.rowDivider]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailTitle}>Auto backup completed</Text>
                <Text style={styles.detailMeta}>Snapshot encrypted · 12:30</Text>
              </View>
              <Text style={styles.activityTime}>12:30</Text>
            </View>
            <View style={styles.detailRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.detailTitle}>5 bills awaiting e-invoice IRN</Text>
                <Text style={styles.detailMeta}>Retry pending on NIC portal</Text>
              </View>
              <Text style={styles.activityTime}>09:15</Text>
            </View>
            <TouchableOpacity
              style={styles.sheetBtn}
              onPress={() => setAlertsOpen(false)}
            >
              <Text style={styles.sheetBtnText}>Close</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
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
    paddingBottom: 24,
  },
  kpiRow: {
    flexDirection: 'row',
  },
  kpiCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 15,
  },
  kpiLeft: {
    marginRight: 6,
  },
  kpiRight: {
    marginLeft: 6,
  },
  kpiLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 8,
  },
  kpiValue: {
    fontSize: 21,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: -0.4,
    marginBottom: 6,
  },
  kpiLink: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.teal,
  },
  kpiMuted: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
  attentionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  attentionIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  rowTextWrap: {
    flex: 1,
    paddingRight: 8,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  rowSubtitle: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  attentionCount: {
    fontSize: 17,
    fontWeight: '800',
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  activityText: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '500',
    color: Colors.textPrimary,
    paddingRight: 12,
  },
  activityTime: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(17,24,34,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  sheet: {
    width: '100%',
    maxWidth: 370,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xxl,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sheetTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  sheetSub: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  detailTitle: {
    fontSize: 14.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  detailMeta: {
    fontSize: 12.5,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  detailAmount: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.navy,
  },
  sheetBtn: {
    marginTop: 14,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
