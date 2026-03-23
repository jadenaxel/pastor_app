import { Feather } from '@expo/vector-icons';
import { TextInput, StyleSheet, Text, View } from 'react-native';

import { appText } from '@/components/app-shell';
import { palette } from '@/constants/app-theme';

type FilterFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
};

export function FilterField({ label, value, onChangeText, placeholder }: FilterFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputShell}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={palette.textSoft}
          style={styles.input}
        />
        <Feather name="chevron-down" size={18} color={palette.textSoft} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flex: 1,
    minWidth: 170,
    gap: 10,
  },
  label: {
    ...appText('600'),
    fontSize: 14,
    color: palette.textSoft,
  },
  inputShell: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: '#FFFFFF',
  },
  input: {
    flex: 1,
    ...appText('600'),
    fontSize: 16,
    color: palette.text,
    paddingVertical: 0,
  },
});
