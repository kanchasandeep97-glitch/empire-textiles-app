import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '../../theme';
import {
  COMPANY_PROFILE_SETTINGS,
  GST_SETTINGS,
  SECURITY_SETTINGS,
} from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import { StatusPill } from '../../components/Badges';
import { LogoutIcon } from '../../components/Icons';

export function CompanySettingsScreen() {
  const { firm, financialYear, setRoleMenuVisible, signOut, switchRole } = useApp();

  const profileRows = COMPANY_PROFILE_SETTINGS.map((row) =>
    row.id === 'cp1' ? { ...row, value: firm } : row
  );

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        eyebrow={`${firm} · FY ${financialYear} · View only`}
        title="Company settings"
        showRoleBadge
        onRoleBadgePress={() => setRoleMenuVisible(true)}
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <SectionLabel style={{ marginTop: 4 }}>COMPANY PROFILE</SectionLabel>
        <Card>
          {profileRows.map((item, idx) => (
            <View
              key={item.id}
              style={[
                styles.profileRow,
                idx < profileRows.length - 1 && styles.divider,
              ]}
            >
              <Text style={styles.profileLabel}>{item.title}</Text>
              <Text style={styles.profileValue}>{item.value}</Text>
            </View>
          ))}
        </Card>

        <SectionLabel>GST & E-INVOICING</SectionLabel>
        <Card>
          {GST_SETTINGS.map((item, idx) => (
            <View
              key={item.id}
              style={[
                styles.toggleRow,
                idx < GST_SETTINGS.length - 1 && styles.divider,
              ]}
            >
              <View style={styles.toggleText}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                {item.subtitle ? (
                  <Text style={styles.settingSub}>{item.subtitle}</Text>
                ) : null}
              </View>
              <StatusPill
                label={item.enabled ? 'ON' : 'OFF'}
                tone={item.enabled ? 'green' : 'muted'}
              />
            </View>
          ))}
        </Card>

        <SectionLabel>DATA & SECURITY</SectionLabel>
        <Card>
          {SECURITY_SETTINGS.map((item, idx) => (
            <View
              key={item.id}
              style={[
                styles.toggleRow,
                idx < SECURITY_SETTINGS.length - 1 && styles.divider,
              ]}
            >
              <View style={styles.toggleText}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                {item.subtitle ? (
                  <Text style={styles.settingSub}>{item.subtitle}</Text>
                ) : null}
              </View>
              <StatusPill
                label={item.enabled ? 'ON' : 'OFF'}
                tone={item.enabled ? 'green' : 'muted'}
              />
            </View>
          ))}
        </Card>

        <View style={styles.actionGroup}>
          <TouchableOpacity
            style={styles.switchBtn}
            activeOpacity={0.8}
            onPress={() => switchRole('user')}
          >
            <Text style={styles.switchBtnText}>Preview User View (Priya)</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.signOutBtn}
            activeOpacity={0.8}
            onPress={signOut}
          >
            <LogoutIcon size={18} color={Colors.red} />
            <Text style={styles.signOutText}>Sign out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    paddingTop: 12,
    paddingBottom: 30,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  profileLabel: {
    fontSize: 14.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  profileValue: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  toggleText: {
    flex: 1,
    paddingRight: 12,
  },
  settingTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  settingSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  actionGroup: {
    marginTop: 20,
    gap: 10,
  },
  switchBtn: {
    height: 46,
    borderRadius: Radius.lg,
    backgroundColor: Colors.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#C5DDD9',
  },
  switchBtnText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.tealDark,
  },
  signOutBtn: {
    height: 46,
    borderRadius: Radius.lg,
    backgroundColor: Colors.redSoft,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.red,
    marginLeft: 8,
  },
});
