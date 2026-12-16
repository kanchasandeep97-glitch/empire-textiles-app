import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Colors, Radius } from '../theme';
import { useApp } from '../context/AppContext';
import { CheckIcon, CloseIcon, LogoutIcon } from './Icons';

export function RoleMenuModal() {
  const {
    roleMenuVisible,
    setRoleMenuVisible,
    role,
    userName,
    firm,
    financialYear,
    switchRole,
    signOut,
  } = useApp();

  if (!roleMenuVisible) return null;

  return (
    <Modal
      visible={roleMenuVisible}
      transparent
      animationType="fade"
      onRequestClose={() => setRoleMenuVisible(false)}
    >
      <Pressable
        style={styles.backdrop}
        onPress={() => setRoleMenuVisible(false)}
      >
        <Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{userName}</Text>
              <Text style={styles.sub}>
                {firm} · FY {financialYear}
              </Text>
            </View>
            <TouchableOpacity onPress={() => setRoleMenuVisible(false)} hitSlop={10}>
              <CloseIcon size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.section}>SWITCH DEMO WORKSPACE</Text>

          <TouchableOpacity
            style={[styles.option, role === 'admin' && styles.optionActive]}
            onPress={() => switchRole('admin')}
          >
            <View style={[styles.avatar, { backgroundColor: Colors.navy }]}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.optionTitle}>Admin view (Arvind)</Text>
              <Text style={styles.optionSub}>Dashboard, ageing, parties, reports & settings</Text>
            </View>
            {role === 'admin' ? <CheckIcon size={18} color={Colors.teal} /> : null}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.option, role === 'user' && styles.optionActive]}
            onPress={() => switchRole('user')}
          >
            <View style={[styles.avatar, { backgroundColor: Colors.teal }]}>
              <Text style={styles.avatarText}>S</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.optionTitle}>User view (Ravi Swami)</Text>
              <Text style={styles.optionSub}>Bills, receipts, party ledger, stock & dispatch</Text>
            </View>
            {role === 'user' ? <CheckIcon size={18} color={Colors.teal} /> : null}
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.logoutRow} onPress={signOut}>
            <LogoutIcon size={19} color={Colors.red} />
            <Text style={styles.logoutText}>Sign out to login screen</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(17,24,34,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.textPrimary,
  },
  sub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  section: {
    fontSize: 11.5,
    fontWeight: '700',
    letterSpacing: 0.7,
    color: Colors.sectionLabel,
    marginBottom: 8,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  optionActive: {
    backgroundColor: Colors.rowSelected,
    borderColor: Colors.teal,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  optionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  optionSub: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: 8,
  },
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: Radius.lg,
    backgroundColor: Colors.redSoft,
  },
  logoutText: {
    color: Colors.red,
    fontSize: 14.5,
    fontWeight: '700',
    marginLeft: 8,
  },
});
