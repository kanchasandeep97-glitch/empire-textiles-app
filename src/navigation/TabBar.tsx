import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../theme';
import {
  BillIcon,
  HomeIcon,
  LedgerIcon,
  PartiesIcon,
  ReportsIcon,
  SettingsIcon,
  ShieldCheckIcon,
  StockBoxIcon,
  TruckIcon,
} from '../components/Icons';

function renderTabIcon(routeName: string, focused: boolean) {
  const color = focused ? Colors.teal : Colors.tabInactive;
  const strokeWidth = focused ? 2.2 : 1.85;

  switch (routeName) {
    case 'Home':
      return <HomeIcon size={22} color={color} strokeWidth={strokeWidth} />;
    case 'Parties':
      return <PartiesIcon size={22} color={color} strokeWidth={strokeWidth} />;
    case 'Reports':
      return <ReportsIcon size={22} color={color} strokeWidth={strokeWidth} />;
    case 'Users':
      return (
        <ShieldCheckIcon size={22} color={color} strokeWidth={strokeWidth} />
      );
    case 'Settings':
      return <SettingsIcon size={22} color={color} strokeWidth={strokeWidth} />;
    case 'Bills':
      return <BillIcon size={22} color={color} strokeWidth={strokeWidth} />;
    case 'Ledger':
      return <LedgerIcon size={22} color={color} strokeWidth={strokeWidth} />;
    case 'Stock':
      return <StockBoxIcon size={22} color={color} strokeWidth={strokeWidth} />;
    case 'Dispatch':
      return <TruckIcon size={22} color={color} strokeWidth={strokeWidth} />;
    default:
      return <HomeIcon size={22} color={color} strokeWidth={strokeWidth} />;
  }
}

export function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        { paddingBottom: Math.max(insets.bottom, 10) },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          typeof options.tabBarLabel === 'string'
            ? options.tabBarLabel
            : options.title ?? route.name;
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            activeOpacity={0.75}
            style={styles.tabBtn}
          >
            {renderTabIcon(route.name, isFocused)}
            <Text
              style={[
                styles.label,
                isFocused ? styles.labelActive : styles.labelInactive,
              ]}
              numberOfLines={1}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 10,
    paddingHorizontal: 4,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  label: {
    fontSize: 11.5,
    marginTop: 4,
  },
  labelActive: {
    color: Colors.teal,
    fontWeight: '700',
  },
  labelInactive: {
    color: Colors.tabInactive,
    fontWeight: '500',
  },
});
