import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors, Radius } from '../theme';
import { AgeingBucket } from '../types';

export function CreditProgressBar({
  percent,
  overLimit,
  trackColor = Colors.surfaceMuted,
  fillColor,
  height = 6,
}: {
  percent: number;
  overLimit?: boolean;
  trackColor?: string;
  fillColor?: string;
  height?: number;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const color = fillColor ?? (overLimit ? Colors.red : Colors.teal);

  return (
    <View style={[styles.track, { backgroundColor: trackColor, height }]}>
      <View
        style={[
          styles.fill,
          { width: `${clamped}%`, backgroundColor: color, height },
        ]}
      />
    </View>
  );
}

export function AgeingStackedBar({
  buckets,
  total,
}: {
  buckets: AgeingBucket[];
  total: number;
}) {
  return (
    <View style={styles.stackedRow}>
      {buckets.map((bucket, idx) => {
        const flexVal = total > 0 ? bucket.amount / total : 1;
        return (
          <View
            key={bucket.id}
            style={[
              styles.stackedSeg,
              {
                flex: flexVal,
                backgroundColor: bucket.color,
                marginRight: idx < buckets.length - 1 ? 3 : 0,
              },
            ]}
          />
        );
      })}
    </View>
  );
}

export function DispatchStepBar({
  steps,
  isDelivered,
}: {
  steps: 1 | 2 | 3 | 4;
  isDelivered?: boolean;
}) {
  const activeColor = isDelivered ? Colors.green : Colors.teal;
  return (
    <View style={styles.stepRow}>
      {[1, 2, 3, 4].map((n) => (
        <View
          key={n}
          style={[
            styles.stepSeg,
            {
              backgroundColor: n <= steps ? activeColor : Colors.border,
              marginRight: n < 4 ? 6 : 0,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: Radius.pill,
  },
  stackedRow: {
    flexDirection: 'row',
    height: 12,
    borderRadius: Radius.pill,
    overflow: 'hidden',
    width: '100%',
  },
  stackedSeg: {
    height: '100%',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  stepSeg: {
    flex: 1,
    height: 5,
    borderRadius: Radius.pill,
  },
});
