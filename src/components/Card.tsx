import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { Colors, Radius } from '../theme';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionLabel({
  children,
  right,
  style,
}: {
  children: string;
  right?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[styles.sectionRow, style]}>
      <View style={styles.sectionTextWrap}>
        <SectionTitleText>{children}</SectionTitleText>
      </View>
      {right ? <SectionRightText>{right}</SectionRightText> : null}
    </View>
  );
}

import { Text } from 'react-native';

function SectionTitleText({ children }: { children: string }) {
  return <Text style={styles.sectionLabel}>{children}</Text>;
}

function SectionRightText({ children }: { children: string }) {
  return <Text style={styles.sectionRight}>{children}</Text>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  sectionTextWrap: {
    flex: 1,
  },
  sectionLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.sectionLabel,
    textTransform: 'uppercase',
  },
  sectionRight: {
    fontSize: 12.5,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
});
