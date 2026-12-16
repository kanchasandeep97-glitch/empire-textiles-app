import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Colors, Radius } from '../theme';
import { SearchIcon } from './Icons';

export function SearchBar({
  value,
  onChangeText,
  placeholder,
  variant = 'admin',
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  variant?: 'admin' | 'user';
}) {
  const isAdmin = variant === 'admin';
  return (
    <View
      style={[
        styles.wrap,
        {
          backgroundColor: isAdmin ? Colors.navySoft : Colors.tealMid,
          borderColor: isAdmin ? Colors.navyBorder : Colors.tealBorder,
        },
      ]}
    >
      <SearchIcon
        size={18}
        color={isAdmin ? Colors.navyMutedText : Colors.tealMutedText}
      />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={isAdmin ? '#9BA6B5' : '#9DC1BF'}
        style={styles.input}
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode="while-editing"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingHorizontal: 13,
  },
  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14.5,
    color: Colors.white,
    paddingVertical: 0,
  },
});
