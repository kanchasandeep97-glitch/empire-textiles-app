import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '../theme';
import { DownloadIcon } from './Icons';

export function PrimaryButton({
  title,
  onPress,
  withDownloadIcon = false,
  backgroundColor = Colors.teal,
}: {
  title: string;
  onPress: () => void;
  withDownloadIcon?: boolean;
  backgroundColor?: string;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.button, { backgroundColor }]}
    >
      {withDownloadIcon ? (
        <View style={styles.iconWrap}>
          <DownloadIcon size={19} color={Colors.white} strokeWidth={2.2} />
        </View>
      ) : null}
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 52,
    borderRadius: Radius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  iconWrap: {
    marginRight: 9,
  },
  text: {
    color: Colors.white,
    fontSize: 15.5,
    fontWeight: '700',
    letterSpacing: 0.1,
  },
});
