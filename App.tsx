import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import ClientApp from './src/client/ClientApp';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <ClientApp />
    </SafeAreaProvider>
  );
}
