import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors, Radius } from '../../theme';
import { APP_USERS, KEY_FORMPERM_NAMES, checkFormPerm } from '../../data/dummyData';
import { EMPIRE_FORMPERM } from '../../data/empireMetadata';
import { useApp } from '../../context/AppContext';
import { AppHeader } from '../../components/AppHeader';
import { Card, SectionLabel } from '../../components/Card';
import { RoleBadge } from '../../components/Badges';
import { CheckIcon, InfoIcon, SearchIcon } from '../../components/Icons';

export function UsersPermissionsScreen() {
  const { openPdf } = useApp();
  const [selectedUserId, setSelectedUserId] = useState('u-dipak');
  const [scope, setScope] = useState<'key' | 'all'>('key');
  const [formQuery, setFormQuery] = useState('');

  const selectedUser =
    APP_USERS.find((u) => u.id === selectedUserId) ?? APP_USERS[1];

  const rows = useMemo(() => {
    const q = formQuery.trim().toLowerCase();
    const base =
      scope === 'key'
        ? EMPIRE_FORMPERM.filter((fp) =>
            KEY_FORMPERM_NAMES.includes(fp.formName.toUpperCase())
          )
        : EMPIRE_FORMPERM;

    return base
      .filter(
        (fp) =>
          !q ||
          fp.formName.toLowerCase().includes(q) ||
          fp.caption.toLowerCase().includes(q)
      )
      .map((fp) => ({
        key: `${fp.formName}-${fp.subformName}`,
        form: fp.caption || fp.formName,
        formCode: fp.formName,
        restricted:
          fp.openLevel > 0 ||
          fp.changeLevel > 0 ||
          fp.deleteLevel > 0 ||
          fp.insertLevel > 0 ||
          fp.openUsers.length > 0 ||
          fp.changeUsers.length > 0 ||
          fp.deleteUsers.length > 0 ||
          fp.insertUsers.length > 0,
        open: checkFormPerm(fp, selectedUser.code, selectedUser.userLevel, 'open'),
        change: checkFormPerm(fp, selectedUser.code, selectedUser.userLevel, 'change'),
        delete: checkFormPerm(fp, selectedUser.code, selectedUser.userLevel, 'delete'),
        add: checkFormPerm(fp, selectedUser.code, selectedUser.userLevel, 'insert'),
      }));
  }, [scope, formQuery, selectedUser]);

  return (
    <View style={styles.screen}>
      <AppHeader
        variant="admin"
        eyebrow={`${APP_USERS.length} users · ${EMPIRE_FORMPERM.length} FORMPERM forms`}
        title="Users & permissions"
        rightAction="download"
        onRightAction={() =>
          openPdf({
            title: 'User permissions matrix',
            fileName: `Permissions_${selectedUser.code.replace(/\s+/g, '_')}.pdf`,
            subtitle: `${selectedUser.name} (${selectedUser.code} · L${selectedUser.userLevel}) · ${rows.length} forms`,
            lines: rows.slice(0, 40).map((p) => ({
              label: p.form,
              value:
                [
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
            Loaded from TABLE: FORMPERM in Empire_Report_Settings.txt. Read-only snapshot of desktop access rules.
          </Text>
        </View>

        <SectionLabel>USERS (FROM FORMPERM)</SectionLabel>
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
                    {user.id === selectedUserId
                      ? `${user.code} · Level ${user.userLevel} · Shown below`
                      : user.subtitle}
                  </Text>
                </View>
                <RoleBadge role={user.role} />
              </TouchableOpacity>
            );
          })}
        </Card>

        <View style={styles.scopeRow}>
          <SectionLabel style={{ marginTop: 0, marginBottom: 0 }}>
            {`${selectedUser.name.toUpperCase()} · ${rows.length} FORMS`}
          </SectionLabel>
          <View style={styles.toggleTrack}>
            <TouchableOpacity
              onPress={() => setScope('key')}
              style={[styles.toggleBtn, scope === 'key' && styles.toggleActive]}
            >
              <Text style={[styles.toggleText, scope === 'key' && styles.toggleTextActive]}>
                Key ({KEY_FORMPERM_NAMES.length})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setScope('all')}
              style={[styles.toggleBtn, scope === 'all' && styles.toggleActive]}
            >
              <Text style={[styles.toggleText, scope === 'all' && styles.toggleTextActive]}>
                All ({EMPIRE_FORMPERM.length})
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {scope === 'all' ? (
          <View style={styles.lightSearchWrap}>
            <SearchIcon size={17} color={Colors.textMuted} />
            <TextInput
              value={formQuery}
              onChangeText={setFormQuery}
              placeholder="Filter 102 forms (e.g. SALEBILL, MASTER)"
              placeholderTextColor={Colors.textMuted}
              style={styles.lightSearchInput}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>
        ) : null}

        <Card>
          <View style={styles.tableHeader}>
            <Text style={[styles.thText, styles.colForm]}>Form</Text>
            <Text style={[styles.thText, styles.colCheck]}>Open</Text>
            <Text style={[styles.thText, styles.colCheck]}>Edit</Text>
            <Text style={[styles.thText, styles.colCheck]}>Del</Text>
            <Text style={[styles.thText, styles.colCheck]}>Add</Text>
          </View>

          {rows.map((perm, idx) => (
            <View
              key={perm.key}
              style={[styles.tableRow, idx < rows.length - 1 && styles.divider]}
            >
              <View style={styles.colForm}>
                <Text style={styles.formName} numberOfLines={1}>
                  {perm.form}
                </Text>
                {perm.restricted ? (
                  <Text style={styles.restrictedTag}>{perm.formCode} · rule</Text>
                ) : (
                  <Text style={styles.codeTag}>{perm.formCode}</Text>
                )}
              </View>
              {[perm.open, perm.change, perm.delete, perm.add].map((allowed, cIdx) => (
                <View key={cIdx} style={styles.colCheckCell}>
                  {allowed ? (
                    <CheckIcon size={16} color={Colors.green} strokeWidth={2.5} />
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
    paddingTop: 14,
    paddingBottom: 28,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.tealSoft,
    borderRadius: Radius.xl,
    paddingHorizontal: 15,
    paddingVertical: 13,
  },
  infoIcon: {
    marginRight: 11,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
    color: Colors.tealDark,
    fontWeight: '500',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 13,
  },
  userRowSelected: {
    backgroundColor: Colors.rowSelected,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '800',
  },
  userInfo: {
    flex: 1,
    paddingRight: 8,
  },
  userName: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  userSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  scopeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginBottom: 8,
  },
  toggleTrack: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radius.pill,
    padding: 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toggleBtn: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  toggleActive: {
    backgroundColor: Colors.navy,
  },
  toggleText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: Colors.white,
  },
  tableHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: Colors.surfaceMuted,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  thText: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  colForm: {
    flex: 1,
    paddingRight: 6,
  },
  colCheck: {
    width: 38,
    textAlign: 'center',
  },
  colCheckCell: {
    width: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  codeTag: {
    fontSize: 10.5,
    color: Colors.textMuted,
    marginTop: 1,
  },
  restrictedTag: {
    fontSize: 10.5,
    fontWeight: '700',
    color: Colors.amber,
    marginTop: 1,
  },
  dash: {
    fontSize: 14,
    color: Colors.textMuted,
  },
  lightSearchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: 12,
    height: 42,
    marginBottom: 10,
  },
  lightSearchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
});
