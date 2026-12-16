import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '../../theme';
import {
  COMPANY_PROFILE_SETTINGS,
  GST_SETTINGS,
  SECURITY_SETTINGS,
} from '../../data/dummyData';
import {
  EMPIRE_BANK_ACCOUNTS,
  EMPIRE_FIRM_CODES,
  EMPIRE_HSN_CODES,
  EMPIRE_SERIES_CODES,
  EMPIRE_SETTINGS_STATS,
} from '../../data/empireMetadata';
import { EMPIRE_SCHEMA_TABLE_COUNT } from '../../types/empireSchema';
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

        <SectionLabel>BANKS & VOUCHER SERIES</SectionLabel>
        <Card>
          <View style={[styles.profileRow, styles.divider]}>
            <Text style={styles.profileLabel}>Firm short codes</Text>
            <Text style={styles.profileValue}>{EMPIRE_FIRM_CODES.join(' · ')}</Text>
          </View>
          <View style={[styles.profileRow, styles.divider]}>
            <Text style={styles.profileLabel}>Bank columns</Text>
            <Text style={[styles.profileValue, { fontSize: 13.5, textAlign: 'right', flex: 1, marginLeft: 12 }]}>
              {EMPIRE_BANK_ACCOUNTS.join(', ')}
            </Text>
          </View>
          <View style={[styles.profileRow, styles.divider]}>
            <Text style={styles.profileLabel}>HSN codes</Text>
            <Text style={styles.profileValue}>{EMPIRE_HSN_CODES.join(', ')}</Text>
          </View>
          <View style={styles.toggleRow}>
            <View style={styles.toggleText}>
              <Text style={styles.settingTitle}>{EMPIRE_SERIES_CODES.length} voucher series</Text>
              <Text style={styles.settingSub} numberOfLines={2}>
                {EMPIRE_SERIES_CODES.slice(0, 12).join(', ')}…
              </Text>
            </View>
          </View>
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

        <Card style={{ marginTop: 12, padding: 14, backgroundColor: Colors.tealSoft, borderColor: '#C5DDD9' }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: Colors.tealDark }}>
            Connected metadata summary
          </Text>
          <Text style={{ fontSize: 12.5, lineHeight: 18, color: Colors.tealDark, marginTop: 3 }}>
            {EMPIRE_SCHEMA_TABLE_COUNT} MySQL tables from Empire_Schema.sql (DDL only, 0 data rows) and{' '}
            {EMPIRE_SETTINGS_STATS.udrsCount} reports, {EMPIRE_SETTINGS_STATS.formPermCount} permission forms,{' '}
            {EMPIRE_SETTINGS_STATS.settingsRowCount} column configs from Empire_Report_Settings.txt. Transaction rows remain sample data until linked to a live API.
          </Text>
        </Card>

        <View style={styles.actionGroup}>
          <TouchableOpacity
            style={styles.switchBtn}
            activeOpacity={0.8}
            onPress={() => switchRole('user')}
          >
            <Text style={styles.switchBtnText}>Preview User View (Ravi Swami)</Text>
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
