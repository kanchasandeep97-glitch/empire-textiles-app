import React, { useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Radius } from '../theme';
import { errText, signIn } from './api';
import { APP_VERSION } from './config';

export default function Login({ notice, onDone }: { notice?: string | null; onDone: () => void }) {
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState('');
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const go = async () => {
    if (!user.trim() || !pw) { setErr('Enter your username and password.'); return; }
    setBusy(true); setErr(null);
    try { await signIn(user, pw); onDone(); }
    catch (e) { setErr(errText(e)); setBusy(false); }
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: Colors.teal }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[s.wrap, { paddingTop: insets.top + 40 }]} keyboardShouldPersistTaps="handled">
        <Text style={s.logo}>Empire</Text>
        <Text style={s.tag}>Your accounts, on your phone</Text>
        <View style={s.card}>
          <Text style={s.label}>Username</Text>
          <TextInput style={s.input} value={user} onChangeText={setUser} autoCapitalize="none" autoCorrect={false} textContentType="username" editable={!busy} />
          <Text style={s.label}>Password</Text>
          <View>
            <TextInput style={[s.input, { paddingRight: 64 }]} value={pw} onChangeText={setPw} secureTextEntry={!show} autoCapitalize="none"
              autoCorrect={false} textContentType="password" editable={!busy} onSubmitEditing={go} />
            <Pressable onPress={() => setShow(v => !v)} style={s.eye} hitSlop={8}><Text style={s.eyeText}>{show ? 'Hide' : 'Show'}</Text></Pressable>
          </View>
          {notice && !err ? <Text style={s.notice}>{notice}</Text> : null}
          {err ? <Text style={s.error}>{err}</Text> : null}
          <Pressable onPress={go} disabled={busy} style={[s.button, busy && { opacity: 0.7 }]}>
            {busy ? <ActivityIndicator color={Colors.white} /> : <Text style={s.buttonText}>Sign in</Text>}
          </Pressable>
        </View>
        <Text style={s.help}>Use the username and password given to you by your service provider.</Text>
        <Text style={[s.help, { marginTop: 6 }]}>Version {APP_VERSION}</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  wrap: { paddingHorizontal: 20, paddingBottom: 40 },
  logo: { color: Colors.white, fontSize: 38, fontWeight: '800', textAlign: 'center' },
  tag: { color: Colors.tealMutedText, textAlign: 'center', marginTop: 4, marginBottom: 28 },
  card: { backgroundColor: Colors.surface, borderRadius: Radius.xl, padding: 18 },
  label: { color: Colors.textSecondary, fontSize: 13, marginBottom: 6, marginTop: 10 },
  input: { borderWidth: 1, borderColor: Colors.border, borderRadius: Radius.md, paddingHorizontal: 12, paddingVertical: 12, fontSize: 16, color: Colors.textPrimary, backgroundColor: Colors.surfaceSubtle },
  eye: { position: 'absolute', right: 12, top: 0, bottom: 0, justifyContent: 'center' },
  eyeText: { color: Colors.teal, fontWeight: '700' },
  button: { backgroundColor: Colors.teal, borderRadius: Radius.md, padding: 15, alignItems: 'center', marginTop: 18 },
  buttonText: { color: Colors.white, fontWeight: '700', fontSize: 16 },
  error: { color: Colors.red, backgroundColor: Colors.redSoft, padding: 10, borderRadius: Radius.sm, marginTop: 14 },
  notice: { color: Colors.amber, backgroundColor: Colors.amberSoft, padding: 10, borderRadius: Radius.sm, marginTop: 14 },
  help: { color: Colors.tealMutedText, textAlign: 'center', marginTop: 18, fontSize: 13 },
});
