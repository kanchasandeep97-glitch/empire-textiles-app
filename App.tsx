import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AppProvider, useApp } from './src/context/AppContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { PdfModal } from './src/components/PdfModal';
import { RoleMenuModal } from './src/components/RoleMenuModal';
import { Colors, Radius } from './src/theme';

function WebPreviewToolbar() {
  const { isAuthenticated, role, signOut, switchRole } = useApp();
  const activeKey = !isAuthenticated ? 'signin' : role;

  return (
    <View style={styles.toolbar}>
      <Text style={styles.toolbarBrand}>Empire Textiles · React Native</Text>
      <View style={styles.toolbarPills}>
        {[
          { key: 'signin', label: 'Sign in' },
          { key: 'admin', label: 'Admin' },
          { key: 'user', label: 'User' },
        ].map((item) => {
          const active = activeKey === item.key;
          return (
            <TouchableOpacity
              key={item.key}
              activeOpacity={0.8}
              onPress={() => {
                if (item.key === 'signin') signOut();
                else if (item.key === 'admin') switchRole('admin');
                else switchRole('user');
              }}
              style={[
                styles.toolbarPill,
                active &&
                  (item.key === 'admin'
                    ? { backgroundColor: Colors.navy }
                    : { backgroundColor: Colors.teal }),
              ]}
            >
              <Text
                style={[
                  styles.toolbarPillText,
                  active && { color: Colors.white },
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

function AppShell() {
  const { width } = useWindowDimensions();
  const { isAuthenticated, role } = useApp();
  const isWideWeb = Platform.OS === 'web' && width >= 540;

  const statusBarStyle = !isAuthenticated ? 'dark' : 'light';
  const statusBarBg = !isAuthenticated
    ? Colors.canvas
    : role === 'admin'
      ? Colors.navy
      : Colors.teal;

  const appTree = (
    <View style={styles.appInner}>
      <StatusBar style={statusBarStyle} backgroundColor={statusBarBg} />
      <RootNavigator />
      <PdfModal />
      <RoleMenuModal />
    </View>
  );

  if (!isWideWeb) {
    return appTree;
  }

  return (
    <View style={styles.webStage}>
      <WebPreviewToolbar />
      <View style={styles.phoneFrame}>{appTree}</View>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  appInner: {
    flex: 1,
    backgroundColor: Colors.canvas,
  },
  webStage: {
    flex: 1,
    backgroundColor: Colors.webBackdrop,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 404,
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  toolbarBrand: {
    fontSize: 12.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  toolbarPills: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.pill,
    padding: 3,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toolbarPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.pill,
  },
  toolbarPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  phoneFrame: {
    width: 404,
    maxWidth: '100%',
    height: '100%',
    maxHeight: 860,
    borderRadius: 34,
    overflow: 'hidden',
    backgroundColor: Colors.canvas,
    borderWidth: 1,
    borderColor: '#D2CCC0',
    shadowColor: '#1B2430',
    shadowOpacity: 0.16,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 14 },
  },
});
