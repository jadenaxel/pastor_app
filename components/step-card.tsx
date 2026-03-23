import { Feather } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { appText } from '@/components/app-shell';
import { palette, softShadow } from '@/constants/app-theme';

type StepCardProps = {
  number: string;
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
};

export function StepCard({ number, icon, title, description }: StepCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{number}</Text>
      </View>
      <View style={styles.iconWrap}>
        <Feather name={icon} size={34} color={palette.text} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 250,
    padding: 28,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.surface,
    alignItems: 'center',
    gap: 18,
    ...softShadow,
  },
  numberBadge: {
    position: 'absolute',
    top: -20,
    left: -16,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.primary,
  },
  numberText: {
    ...appText('800'),
    fontSize: 28,
    color: '#FFFFFF',
  },
  iconWrap: {
    width: 98,
    height: 98,
    borderRadius: 49,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EDF2FF',
  },
  title: {
    ...appText('800'),
    fontSize: 20,
    color: palette.text,
    textAlign: 'center',
  },
  description: {
    ...appText('500'),
    fontSize: 16,
    lineHeight: 26,
    color: palette.textMuted,
    textAlign: 'center',
  },
});
