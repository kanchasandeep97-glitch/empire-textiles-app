import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius } from '../../theme';
import { useApp } from '../../context/AppContext';
import { FINANCIAL_YEARS, FIRMS } from '../../data/dummyData';
import { ChevronDownIcon, CloseIcon, EmpireLogoIcon } from '../../components/Icons';
import { SelectModal } from '../../components/SelectModal';
import { UserRole } from '../../types';

export function SignInScreen() {
  const insets = useSafeAreaInsets();
  const { signIn, firm: defaultFirm, financialYear: defaultYear } = useApp();

  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [firm, setFirm] = useState(defaultFirm);
  const [year, setYear] = useState(defaultYear);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [firmPickerOpen, setFirmPickerOpen] = useState(false);
  const [yearPickerOpen, setYearPickerOpen] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSignIn = () => {
    signIn({ role: selectedRole, firm, year, username });
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.flex}
        contentContainerStyle={[
          styles.container,
          {
            paddingTop: Math.max(insets.top, 24) + 28,
            paddingBottom: Math.max(insets.bottom, 24) + 20,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandBlock}>
          <View style={styles.logoBox}>
            <EmpireLogoIcon size={28} color={Colors.white} />
          </View>
          <Text style={styles.brandTitle}>Empire</Text>
          <Text style={styles.brandSubtitle}>
            Textile trading & mill accounts, on your phone
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.fieldLabel}>Sign in as</Text>

          <View style={styles.segmentTrack}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setSelectedRole('admin')}
              style={[
                styles.segmentBtn,
                selectedRole === 'admin' && styles.segmentBtnAdmin,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  selectedRole === 'admin' && styles.segmentTextActive,
                ]}
              >
                Admin
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => setSelectedRole('user')}
              style={[
                styles.segmentBtn,
                selectedRole === 'user' && styles.segmentBtnUser,
              ]}
            >
              <Text
                style={[
                  styles.segmentText,
                  selectedRole === 'user' && styles.segmentTextActive,
                ]}
              >
                User
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.roleHint}>
            {selectedRole === 'admin'
              ? 'View-only access to every report, party, user permission and company setting. Download any report as PDF.'
              : 'Access sales bills, receipts, party ledgers, stock prices and dispatch tracking for your assigned godown.'}
          </Text>

          <View style={styles.dropdownRow}>
            <View style={{ flex: 1.38, marginRight: 10 }}>
              <Text style={styles.fieldLabel}>Firm</Text>
              <TouchableOpacity
                activeOpacity={0.75}
                style={styles.selectBox}
                onPress={() => setFirmPickerOpen(true)}
              >
                <Text style={styles.selectValue} numberOfLines={1}>
                  {firm}
                </Text>
                <ChevronDownIcon size={17} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={{ flex: 0.92 }}>
              <Text style={styles.fieldLabel}>Year</Text>
              <TouchableOpacity
                activeOpacity={0.75}
                style={styles.selectBox}
                onPress={() => setYearPickerOpen(true)}
              >
                <Text style={styles.selectValue} numberOfLines={1}>
                  {year}
                </Text>
                <ChevronDownIcon size={17} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>Username</Text>
            <TextInput
              value={username}
              onChangeText={setUsername}
              placeholder="Enter username"
              placeholderTextColor={Colors.textMuted}
              style={styles.input}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.fieldLabel}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Enter password"
              placeholderTextColor={Colors.textMuted}
              style={styles.input}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.88}
            style={styles.signInBtn}
            onPress={handleSignIn}
          >
            <Text style={styles.signInBtnText}>Sign in</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.forgotWrap}
          onPress={() => setForgotOpen(true)}
        >
          <Text style={styles.forgotText}>
            Forgot password? Ask your admin to reset it.
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <SelectModal
        visible={firmPickerOpen}
        title="Select Firm"
        options={FIRMS}
        selected={firm}
        onSelect={setFirm}
        onClose={() => setFirmPickerOpen(false)}
      />

      <SelectModal
        visible={yearPickerOpen}
        title="Select Financial Year"
        options={FINANCIAL_YEARS}
        selected={year}
        onSelect={setYear}
        onClose={() => setYearPickerOpen(false)}
      />

      <Modal
        visible={forgotOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setForgotOpen(false)}
      >
        <Pressable style={styles.modalBackdrop} onPress={() => setForgotOpen(false)}>
          <Pressable style={styles.modalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Password reset</Text>
              <TouchableOpacity onPress={() => setForgotOpen(false)}>
                <CloseIcon size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalBody}>
              User passwords are managed inside the Empire desktop accounting software. Contact your firm admin to issue a temporary password.
            </Text>
            <Text style={styles.modalHint}>
              Demo tip: You can leave username and password blank and tap Sign in to explore both Admin and User views.
            </Text>
            <TouchableOpacity
              style={styles.modalBtn}
              onPress={() => setForgotOpen(false)}
            >
              <Text style={styles.modalBtnText}>Got it</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 22,
    justifyContent: 'space-between',
  },
  brandBlock: {
    marginBottom: 24,
  },
  logoBox: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: Colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  brandTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.navy,
    letterSpacing: -0.6,
  },
  brandSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 5,
    lineHeight: 21,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xxl,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  segmentTrack: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceMuted,
    borderRadius: Radius.lg,
    padding: 4,
    marginBottom: 14,
  },
  segmentBtn: {
    flex: 1,
    height: 44,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentBtnAdmin: {
    backgroundColor: Colors.navy,
  },
  segmentBtnUser: {
    backgroundColor: Colors.teal,
  },
  segmentText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  segmentTextActive: {
    color: Colors.white,
  },
  roleHint: {
    fontSize: 13.5,
    lineHeight: 19.5,
    color: Colors.textSecondary,
    marginBottom: 18,
  },
  dropdownRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  selectBox: {
    height: 48,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectValue: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    flex: 1,
    marginRight: 6,
  },
  inputGroup: {
    marginBottom: 16,
  },
  input: {
    height: 48,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    paddingHorizontal: 14,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  signInBtn: {
    height: 52,
    borderRadius: Radius.lg,
    backgroundColor: Colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  signInBtnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  forgotWrap: {
    paddingTop: 28,
    alignItems: 'center',
  },
  forgotText: {
    fontSize: 13.5,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(17,24,34,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xxl,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  modalBody: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textSecondary,
    marginBottom: 10,
  },
  modalHint: {
    fontSize: 12.5,
    lineHeight: 18,
    color: Colors.tealDark,
    backgroundColor: Colors.tealSoft,
    padding: 10,
    borderRadius: Radius.md,
    marginBottom: 14,
  },
  modalBtn: {
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBtnText: {
    color: Colors.white,
    fontSize: 14.5,
    fontWeight: '700',
  },
});
