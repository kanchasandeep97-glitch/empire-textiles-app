import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius } from '../theme';
import { BackIcon, BellIcon, DownloadIcon, LogoutIcon } from './Icons';
import { RoleBadge } from './Badges';
import { UserRole } from '../types';

interface AppHeaderProps {
  variant: UserRole;
  eyebrow?: string;
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  showRoleBadge?: boolean;
  onRoleBadgePress?: () => void;
  rightAction?: 'bell' | 'download' | 'logout' | 'none';
  onRightAction?: () => void;
  bottomSlot?: React.ReactNode;
}

export function AppHeader({
  variant,
  eyebrow,
  title,
  showBack,
  onBack,
  showRoleBadge,
  onRoleBadgePress,
  rightAction = 'none',
  onRightAction,
  bottomSlot,
}: AppHeaderProps) {
  const insets = useSafeAreaInsets();
  const isAdmin = variant === 'admin';
  const bg = isAdmin ? Colors.navy : Colors.teal;
  const mutedColor = isAdmin ? Colors.navyMutedText : Colors.tealMutedText;
  const actionBg = isAdmin ? Colors.navySoft : Colors.tealMid;
  const actionBorder = isAdmin ? Colors.navyBorder : Colors.tealBorder;

  return (
    <View style={[styles.container, { backgroundColor: bg, paddingTop: Math.max(insets.top, 14) + 6 }]}>
      <View style={styles.topRow}>
        {showBack ? (
          <TouchableOpacity
            onPress={onBack}
            activeOpacity={0.7}
            style={styles.backBtn}
            hitSlop={10}
          >
            <BackIcon size={24} color={Colors.white} strokeWidth={2.2} />
          </TouchableOpacity>
        ) : null}

        <View style={styles.titleBlock}>
          {eyebrow ? (
            <Text style={[styles.eyebrow, { color: mutedColor }]} numberOfLines={1}>
              {eyebrow}
            </Text>
          ) : null}
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>

        <View style={styles.rightGroup}>
          {showRoleBadge ? (
            <View style={rightAction !== 'none' ? styles.badgeGap : undefined}>
              <RoleBadge
                role={variant}
                invertedOnTeal={!isAdmin}
                onPress={onRoleBadgePress}
              />
            </View>
          ) : null}

          {rightAction !== 'none' ? (
            <TouchableOpacity
              onPress={onRightAction}
              activeOpacity={0.75}
              style={[
                styles.iconButton,
                { backgroundColor: actionBg, borderColor: actionBorder },
              ]}
            >
              {rightAction === 'bell' ? (
                <BellIcon size={20} color={Colors.white} />
              ) : rightAction === 'download' ? (
                <DownloadIcon size={20} color={Colors.white} />
              ) : (
                <LogoutIcon size={20} color={Colors.white} />
              )}
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {bottomSlot ? <View style={styles.bottomSlot}>{bottomSlot}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    paddingBottom: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    marginRight: 10,
    paddingVertical: 4,
    paddingRight: 4,
  },
  titleBlock: {
    flex: 1,
    paddingRight: 8,
  },
  eyebrow: {
    fontSize: 12.5,
    fontWeight: '500',
    marginBottom: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: -0.3,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeGap: {
    marginRight: 10,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSlot: {
    marginTop: 14,
  },
});
