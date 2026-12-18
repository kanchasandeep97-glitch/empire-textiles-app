import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { s } from './styles';

export default function Dropdown({ label, value, options, onChange }: {
  label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void;
}) {
  const [shown, setShown] = useState(false);
  return (
    <View>
      <Text style={s.sub}>{label}</Text>
      <TouchableOpacity style={s.input} onPress={() => setShown(!shown)}>
        <Text>{options.find((o) => o.value === value)?.label ?? 'Select'}  ▾</Text>
      </TouchableOpacity>
      {shown && options.map((o) => (
        <TouchableOpacity key={o.value} style={s.card} onPress={() => { onChange(o.value); setShown(false); }}>
          <Text style={s.bold}>{o.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
