import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { appText } from '@/components/app-shell';
import { palette, softShadow } from '@/constants/app-theme';
import { Preacher } from '@/constants/mock-data';

type PreacherCardProps = {
  preacher: Preacher;
  compact?: boolean;
};

export function PreacherCard({ preacher, compact = false }: PreacherCardProps) {
  const initials = preacher.name
    .split(' ')
    .slice(0, 2)
    .map((piece) => piece[0])
    .join('');

  return (
    <View style={[styles.card, compact && styles.cardCompact]}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        <View style={styles.headerText}>
          <Text style={styles.name}>{preacher.name}</Text>
          <Text style={styles.role}>{preacher.role}</Text>
        </View>
      </View>

      <Text numberOfLines={compact ? 2 : 3} style={styles.bio}>
        {preacher.bio}
      </Text>

      <View style={styles.metaGrid}>
        <View style={styles.metaRow}>
          <Feather name="map-pin" size={15} color={palette.primary} />
          <Text style={styles.metaText}>{preacher.city}</Text>
        </View>
        <View style={styles.metaRow}>
          <Feather name="clock" size={15} color={palette.primary} />
          <Text style={styles.metaText}>{preacher.years} anos sirviendo</Text>
        </View>
      </View>

      <View style={styles.chipRow}>
        {preacher.specialties.slice(0, compact ? 2 : 3).map((specialty) => (
          <View key={specialty} style={styles.chip}>
            <Text style={styles.chipText}>{specialty}</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <View style={styles.footerText}>
          <Text style={styles.availabilityLabel}>Disponibilidad</Text>
          <Text style={styles.availabilityValue}>{preacher.availability}</Text>
        </View>

        <Link
          href={{
            pathname: '/modal',
            params: { speakerId: preacher.id },
          }}
          asChild>
          <Pressable style={styles.button}>
            <Text style={styles.buttonText}>Solicitar reserva</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 280,
    gap: 18,
    padding: 24,
    borderRadius: 28,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    ...softShadow,
  },
  cardCompact: {
    minWidth: 250,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.primarySoft,
  },
  avatarText: {
    ...appText('800'),
    fontSize: 20,
    color: palette.primaryDark,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  name: {
    ...appText('800'),
    fontSize: 20,
    color: palette.text,
  },
  role: {
    ...appText('600'),
    fontSize: 15,
    color: palette.textMuted,
  },
  bio: {
    ...appText('500'),
    fontSize: 15,
    lineHeight: 24,
    color: palette.textMuted,
  },
  metaGrid: {
    gap: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  metaText: {
    ...appText('600'),
    fontSize: 15,
    color: palette.text,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: palette.surfaceMuted,
  },
  chipText: {
    ...appText('700'),
    fontSize: 13,
    color: palette.primaryDark,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  footerText: {
    flex: 1,
    gap: 4,
  },
  availabilityLabel: {
    ...appText('600'),
    fontSize: 13,
    color: palette.textSoft,
  },
  availabilityValue: {
    ...appText('700'),
    fontSize: 15,
    color: palette.text,
  },
  button: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: palette.primary,
  },
  buttonText: {
    ...appText('700'),
    fontSize: 14,
    color: '#FFFFFF',
  },
});
