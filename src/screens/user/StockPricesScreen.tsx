import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Radius } from '../../theme';
import { STOCK_DESIGNS } from '../../data/dummyData';
import { formatINR } from '../../utils/format';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { SearchBar } from '../../components/SearchBar';
import { FilterChips } from '../../components/FilterChips';
import { CloseIcon } from '../../components/Icons';
import { StockDesign } from '../../types';

const STOCK_CHIPS = [
  { id: 'All', label: 'All' },
  { id: 'Georgette', label: 'Georgette' },
  { id: 'Chiffon', label: 'Chiffon' },
  { id: 'Crepe', label: 'Crepe' },
  { id: 'Satin', label: 'Satin' },
];

export function StockPricesScreen() {
  const { openPdf, setRoleMenuVisible } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [activeDesign, setActiveDesign] = useState<StockDesign | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STOCK_DESIGNS.filter((d) => {
      const matchCat = category === 'All' || d.category === category;
      const matchQuery =
        !q ||
        d.code.toLowerCase().includes(q) ||
        d.quality.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, category]);

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="user"
        eyebrow="Main godown · View only"
        title="Stock & prices"
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
        rightAction="download"
        onRightAction={() =>
          openPdf({
            title: 'Stock & rate list',
            fileName: 'Empire_Stock_Rates_02-12-2026.pdf',
            subtitle: `Main godown · ${filtered.length} shown of 148 designs`,
            lines: filtered.map((d) => ({
              label: `${d.code} · ${d.quality} (${d.stockPcs} pcs)`,
              value: `${formatINR(d.ratePerPc)} / pc`,
            })),
          })
        }
        bottomSlot={
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Search design no. or quality"
            variant="user"
          />
        }
      />

      <FilterChips
        options={STOCK_CHIPS}
        activeId={category}
        onSelect={setCategory}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.showingCount}>
          Showing {filtered.length} of 148 designs
        </Text>

        {filtered.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No designs match “{query}”.</Text>
          </View>
        ) : (
          filtered.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.78}
              style={styles.designCard}
              onPress={() => setActiveDesign(item)}
            >
              <View
                style={[styles.swatch, { backgroundColor: item.colorHex }]}
              />
              <View style={styles.info}>
                <Text style={styles.title}>
                  {item.code} · {item.quality}
                </Text>
                <Text
                  style={[
                    styles.stockText,
                    item.lowStock && { color: Colors.red, fontWeight: '600' },
                  ]}
                >
                  {item.lowStock
                    ? `Low stock · ${item.stockPcs} pcs`
                    : `Stock ${item.stockPcs} pcs`}
                </Text>
                <Text style={styles.priceLine}>
                  <Text style={styles.priceBold}>
                    {formatINR(item.ratePerPc)}
                  </Text>
                  <Text style={styles.priceUnit}> per pc</Text>
                </Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      <Modal
        visible={!!activeDesign}
        transparent
        animationType="fade"
        onRequestClose={() => setActiveDesign(null)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setActiveDesign(null)}
        >
          <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
            {activeDesign ? (
              <>
                <View style={styles.sheetHeader}>
                  <View
                    style={[
                      styles.modalSwatch,
                      { backgroundColor: activeDesign.colorHex },
                    ]}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.sheetTitle}>{activeDesign.code}</Text>
                    <Text style={styles.sheetSub}>{activeDesign.quality}</Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setActiveDesign(null)}
                    hitSlop={8}
                  >
                    <CloseIcon size={20} color={Colors.textSecondary} />
                  </TouchableOpacity>
                </View>

                <Text style={styles.desc}>{activeDesign.description}</Text>

                <View style={styles.metaGrid}>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Wholesale rate</Text>
                    <Text style={styles.metaVal}>
                      {formatINR(activeDesign.ratePerPc)} / pc
                    </Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Available stock</Text>
                    <Text
                      style={[
                        styles.metaVal,
                        activeDesign.lowStock && { color: Colors.red },
                      ]}
                    >
                      {activeDesign.stockPcs} pcs
                    </Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>HSN / GST</Text>
                    <Text style={styles.metaVal}>
                      {activeDesign.hsn} · {activeDesign.gstPct}%
                    </Text>
                  </View>
                  <View style={styles.metaItem}>
                    <Text style={styles.metaLabel}>Godown location</Text>
                    <Text style={styles.metaVal}>{activeDesign.rack}</Text>
                  </View>
                </View>

                <Text style={styles.shadesLabel}>AVAILABLE SHADES</Text>
                <View style={styles.shadesWrap}>
                  {activeDesign.shades.map((s) => (
                    <View key={s} style={styles.shadeChip}>
                      <Text style={styles.shadeText}>{s}</Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  style={styles.doneBtn}
                  onPress={() => setActiveDesign(null)}
                >
                  <Text style={styles.doneBtnText}>Close</Text>
                </TouchableOpacity>
              </>
            ) : null}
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
    paddingBottom: 28,
  },
  showingCount: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  designCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
  },
  swatch: {
    width: 66,
    height: 66,
    borderRadius: 13,
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 3,
  },
  stockText: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  priceLine: {
    fontSize: 14.5,
  },
  priceBold: {
    fontWeight: '800',
    color: Colors.navy,
    fontSize: 15.5,
  },
  priceUnit: {
    color: Colors.textSecondary,
    fontWeight: '500',
    fontSize: 13.5,
  },
  emptyBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14.5,
    color: Colors.textMuted,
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
    alignItems: 'center',
    marginBottom: 12,
  },
  modalSwatch: {
    width: 44,
    height: 44,
    borderRadius: 11,
    marginRight: 12,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.navy,
  },
  sheetSub: {
    fontSize: 13.5,
    color: Colors.textSecondary,
  },
  desc: {
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.textSecondary,
    marginBottom: 14,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: Colors.canvas,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.divider,
    padding: 12,
    marginBottom: 14,
  },
  metaItem: {
    width: '50%',
    paddingVertical: 5,
  },
  metaLabel: {
    fontSize: 11.5,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  metaVal: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  shadesLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.sectionLabel,
    marginBottom: 8,
  },
  shadesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  shadeChip: {
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radius.pill,
    paddingHorizontal: 11,
    paddingVertical: 5,
    marginRight: 6,
    marginBottom: 6,
  },
  shadeText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  doneBtn: {
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  doneBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
