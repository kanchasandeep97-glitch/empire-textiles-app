import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '../theme';

export interface ChipOption {
  id: string;
  label: string;
}

export function FilterChips({
  options,
  activeId,
  onSelect,
  scrollable = true,
  horizontalPadding = 16,
}: {
  options: ChipOption[];
  activeId: string;
  onSelect: (id: string) => void;
  scrollable?: boolean;
  horizontalPadding?: number;
}) {
  const content = options.map((opt) => {
    const active = opt.id === activeId;
    return (
      <TouchableOpacity
        key={opt.id}
        onPress={() => onSelect(opt.id)}
        activeOpacity={0.8}
        style={[
          styles.chip,
          active ? styles.chipActive : styles.chipInactive,
        ]}
      >
        <Text
          style={[
            styles.chipText,
            active ? styles.chipTextActive : styles.chipTextInactive,
          ]}
        >
          {opt.label}
        </Text>
      </TouchableOpacity>
    );
  });

  if (!scrollable) {
    return (
      <View style={[styles.rowWrap, { paddingHorizontal: horizontalPadding }]}>
        {content}
      </View>
    );
  }

  return (
    <View style={styles.scrollOuter}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: horizontalPadding },
        ]}
      >
        {content}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollOuter: {
    flexGrow: 0,
    flexShrink: 0,
  },
  scrollView: {
    flexGrow: 0,
    flexShrink: 0,
  },
  scrollContent: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowWrap: {
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: Radius.pill,
    borderWidth: 1,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: Colors.teal,
    borderColor: Colors.teal,
  },
  chipInactive: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  chipText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  chipTextActive: {
    color: Colors.white,
  },
  chipTextInactive: {
    color: Colors.textPrimary,
  },
});
