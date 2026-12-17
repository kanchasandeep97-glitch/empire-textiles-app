import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import PartyApp from './src/party/PartyApp';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <PartyApp />
    </SafeAreaProvider>
  );
}
