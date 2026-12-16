import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '../theme';
import { UserRole } from '../types';

export function RoleBadge({
  role,
  onPress,
  invertedOnTeal,
}: {
  role: UserRole;
  onPress?: () => void;
  invertedOnTeal?: boolean;
}) {
  const isAdmin = role === 'admin';
  const bg = isAdmin
    ? Colors.gold
    : invertedOnTeal
      ? Colors.white
      : Colors.tealSoft;
  const text = isAdmin ? Colors.navy : Colors.teal;

  const content = (
    <View style={[styles.rolePill, { backgroundColor: bg }]}>
      <Text style={[styles.roleText, { color: text }]}>
        {isAdmin ? 'ADMIN' : 'USER'}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} hitSlop={8}>
        {content}
      </TouchableOpacity>
    );
  }
  return content;
}

export function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: 'green' | 'amber' | 'red' | 'teal' | 'muted';
}) {
  const palette = {
    green: { bg: Colors.greenSoft, fg: Colors.green },
    amber: { bg: Colors.amberSoft, fg: Colors.amber },
    red: { bg: Colors.redSoft, fg: Colors.red },
    teal: { bg: Colors.tealSoft, fg: Colors.teal },
    muted: { bg: Colors.surfaceMuted, fg: Colors.textSecondary },
  }[tone];

  return (
    <View style={[styles.statusPill, { backgroundColor: palette.bg }]}>
      <Text style={[styles.statusText, { color: palette.fg }]}>{label}</Text>
    </View>
  );
}

export function GradeBadge({ grade }: { grade: 'A' | 'B' | 'C' }) {
  const tone = grade === 'A' ? 'green' : grade === 'B' ? 'amber' : 'red';
  return <StatusPill label={`Grade ${grade}`} tone={tone} />;
}

const styles = StyleSheet.create({
  rolePill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  roleText: {
    fontSize: 11.5,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  statusPill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
