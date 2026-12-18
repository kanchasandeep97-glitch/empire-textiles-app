import { StyleSheet } from 'react-native';
import { Colors } from '../theme';

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.canvas, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, marginVertical: 8 },
  sub: { color: Colors.textSecondary, marginTop: 2 },
  bold: { fontWeight: '700', color: Colors.textPrimary },
  link: { color: Colors.teal, fontWeight: '700', paddingVertical: 6 },
  input: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 10, padding: 12, marginBottom: 10 },
  card: { backgroundColor: Colors.surface, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, padding: 12, marginBottom: 8 },
  button: { backgroundColor: Colors.teal, borderRadius: 10, padding: 14, alignItems: 'center', marginVertical: 8 },
  buttonText: { color: Colors.white, fontWeight: '700' },
});
