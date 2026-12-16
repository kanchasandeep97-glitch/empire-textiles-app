import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '../../theme';
import { APP_USERS } from '../../data/dummyData';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import { RoleBadge } from '../../components/Badges';
import { CheckIcon, InfoIcon } from '../../components/Icons';

export function UsersPermissionsScreen() {
  const { openPdf } = useApp();
  const [selectedUserId, setSelectedUserId] = useState('u-ravi');

  const selectedUser =
    APP_USERS.find((u) => u.id === selectedUserId) ?? APP_USERS[2];

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        eyebrow="View only"
        title="Users & permissions"
        rightAction="download"
        onRightAction={() =>
          openPdf({
            title: 'User permissions matrix',
            fileName: `Permissions_${selectedUser.name}.pdf`,
            subtitle: `${selectedUser.name} (${selectedUser.role.toUpperCase()}) · ${selectedUser.godown}`,
            lines: selectedUser.permissions.map((p) => ({
              label: p.form,
              value: [
                p.open ? 'Open' : null,
                p.change ? 'Edit' : null,
                p.delete ? 'Del' : null,
                p.add ? 'Add' : null,
              ]
                .filter(Boolean)
                .join(', ') || 'No access',
            })),
          })
        }
      />

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoBanner}>
          <View style={styles.infoIcon}>
            <InfoIcon size={20} color={Colors.tealDark} />
          </View>
          <Text style={styles.infoText}>
            This is a read-only list. Users and their rights are managed in the desktop software.
          </Text>
        </View>

        <SectionLabel>USERS</SectionLabel>
        <Card>
          {APP_USERS.map((user, idx) => {
            const isSelected = user.id === selectedUserId;
            const avatarBg =
              user.role === 'admin'
                ? Colors.navy
                : isSelected
                  ? Colors.teal
                  : Colors.tealSoft;
            const avatarFg =
              user.role === 'admin' || isSelected ? Colors.white : Colors.teal;

            return (
              <TouchableOpacity
                key={user.id}
                activeOpacity={0.75}
                onPress={() => setSelectedUserId(user.id)}
                style={[
                  styles.userRow,
                  isSelected && styles.userRowSelected,
                  idx < APP_USERS.length - 1 && styles.divider,
                ]}
              >
                <View style={[styles.avatar, { backgroundColor: avatarBg }]}>
                  <Text style={[styles.avatarText, { color: avatarFg }]}>
                    {user.initial}
                  </Text>
                </View>
                <View style={styles.userInfo}>
                  <Text style={styles.userName}>{user.name}</Text>
                  <Text style={styles.userSub}>
                    {user.id === selectedUserId && user.role !== 'admin'
                      ? user.subtitle.includes('Shown below')
                        ? user.subtitle
                        : `${user.subtitle.split('·')[0].trim()} · Shown below`
                      : user.subtitle.replace(' · Shown below', ` · ${user.godown}`)}
                  </Text>
                </View>
                <RoleBadge role={user.role} />
              </TouchableOpacity>
            );
          })}
        </Card>

        <SectionLabel>{`${selectedUser.name.toUpperCase()} · FORM ACCESS`}</SectionLabel>
        <Card>
          <View style={styles.tableHeader}>
            <Text style={[styles.thText, styles.colForm]}>Form</Text>
            <Text style={[styles.thText, styles.colCheck]}>Open</Text>
            <Text style={[styles.thText, styles.colCheck]}>Change</Text>
            <Text style={[styles.thText, styles.colCheck]}>Delete</Text>
            <Text style={[styles.thText, styles.colCheck]}>Add</Text>
          </View>

          {selectedUser.permissions.map((perm, idx) => (
            <View
              key={perm.form}
              style={[
                styles.tableRow,
                idx < selectedUser.permissions.length - 1 && styles.divider,
              ]}
            >
              <Text style={[styles.formName, styles.colForm]}>{perm.form}</Text>
              {[perm.open, perm.change, perm.delete, perm.add].map((allowed, cIdx) => (
                <View key={cIdx} style={styles.colCheckCell}>
                  {allowed ? (
                    <CheckIcon size={17} color={Colors.green} strokeWidth={2.5} />
                  ) : (
                    <Text style={styles.dash}>–</Text>
                  )}
                </View>
              ))}
            </View>
          ))}
        </Card>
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
    paddingTop: 16,
    paddingBottom: 28,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.tealSoft,
    borderRadius: Radius.xl,
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  infoIcon: {
    marginRight: 11,
  },
  infoText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 19,
    color: Colors.tealDark,
    fontWeight: '500',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 14,
  },
  userRowSelected: {
    backgroundColor: Colors.rowSelected,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  avatarText: {
    fontSize: 16,
    fontWeight: '800',
  },
  userInfo: {
    flex: 1,
    paddingRight: 8,
  },
  userName: {
    fontSize: 15.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  userSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  thText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 16,
  },
  colForm: {
    flex: 1.9,
    paddingRight: 6,
  },
  colCheck: {
    flex: 0.62,
    textAlign: 'center',
  },
  colCheckCell: {
    flex: 0.62,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  dash: {
    fontSize: 16,
    color: Colors.textMuted,
    fontWeight: '600',
  },
});
