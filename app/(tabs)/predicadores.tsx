import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { startTransition, useDeferredValue, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppShell, PageSection, SectionHeading, appText } from '@/components/app-shell';
import { PreacherCard } from '@/components/preacher-card';
import { palette } from '@/constants/app-theme';
import { preachers } from '@/constants/mock-data';

const allSpecialties = ['Todos', 'Evangelismo', 'Jovenes', 'Familias', 'Discipulado', 'Mision'];

export default function PreachersScreen() {
  const params = useLocalSearchParams<{
    association?: string;
    zone?: string;
    district?: string;
    church?: string;
  }>();
  const [query, setQuery] = useState('');
  const [association, setAssociation] = useState('');
  const [zone, setZone] = useState('');
  const [district, setDistrict] = useState('');
  const [church, setChurch] = useState('');
  const [specialty, setSpecialty] = useState('Todos');

  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  useEffect(() => {
    setAssociation(typeof params.association === 'string' ? params.association : '');
    setZone(typeof params.zone === 'string' ? params.zone : '');
    setDistrict(typeof params.district === 'string' ? params.district : '');
    setChurch(typeof params.church === 'string' ? params.church : '');
  }, [params.association, params.zone, params.district, params.church]);

  const filteredPreachers = preachers.filter((preacher) => {
    const matchesQuery =
      deferredQuery.length === 0 ||
      preacher.name.toLowerCase().includes(deferredQuery) ||
      preacher.bio.toLowerCase().includes(deferredQuery) ||
      preacher.city.toLowerCase().includes(deferredQuery) ||
      preacher.specialties.some((item) => item.toLowerCase().includes(deferredQuery));

    const matchesAssociation =
      association.length === 0 ||
      preacher.association.toLowerCase().includes(association.trim().toLowerCase());

    const matchesZone =
      zone.length === 0 || preacher.zone.toLowerCase().includes(zone.trim().toLowerCase());

    const matchesDistrict =
      district.length === 0 ||
      preacher.district.toLowerCase().includes(district.trim().toLowerCase());

    const matchesChurch =
      church.length === 0 || preacher.church.toLowerCase().includes(church.trim().toLowerCase());

    const matchesSpecialty =
      specialty === 'Todos' || preacher.specialties.includes(specialty);

    return (
      matchesQuery &&
      matchesAssociation &&
      matchesZone &&
      matchesDistrict &&
      matchesChurch &&
      matchesSpecialty
    );
  });

  return (
    <AppShell activeRoute="/predicadores">
      <PageSection style={styles.pageIntro}>
        <SectionHeading
          title="Predicadores"
          description="Encuentra y contacta predicadores para cultos, congresos, semanas de oracion y actividades especiales."
        />

        <View style={styles.filterPanel}>
          <View style={styles.searchInputShell}>
            <Feather name="search" size={20} color={palette.textSoft} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Buscar por nombre, ciudad o tema"
              placeholderTextColor={palette.textSoft}
              style={styles.searchInput}
            />
          </View>

          <View style={styles.filterGrid}>
            <TextInput
              value={association}
              onChangeText={setAssociation}
              placeholder="Asociacion"
              placeholderTextColor={palette.textSoft}
              style={styles.secondaryInput}
            />
            <TextInput
              value={zone}
              onChangeText={setZone}
              placeholder="Zona"
              placeholderTextColor={palette.textSoft}
              style={styles.secondaryInput}
            />
            <TextInput
              value={district}
              onChangeText={setDistrict}
              placeholder="Distrito"
              placeholderTextColor={palette.textSoft}
              style={styles.secondaryInput}
            />
            <TextInput
              value={church}
              onChangeText={setChurch}
              placeholder="Iglesia"
              placeholderTextColor={palette.textSoft}
              style={styles.secondaryInput}
            />
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
            {allSpecialties.map((item) => {
              const selected = item === specialty;

              return (
                <Pressable
                  key={item}
                  onPress={() => {
                    startTransition(() => {
                      setSpecialty(item);
                    });
                  }}
                  style={[styles.chip, selected && styles.chipSelected]}>
                  <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{item}</Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </PageSection>

      <PageSection style={styles.resultsSection}>
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsCount}>{filteredPreachers.length} resultados activos</Text>
          <Text style={styles.resultsHint}>Reservas y contacto directo desde cada perfil.</Text>
        </View>

        {filteredPreachers.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No encontramos predicadores con esos filtros.</Text>
            <Text style={styles.emptyDescription}>
              Ajusta la asociacion, la zona o el texto de busqueda para ampliar los resultados.
            </Text>
          </View>
        ) : (
          <View style={styles.cardGrid}>
            {filteredPreachers.map((preacher) => (
              <PreacherCard key={preacher.id} preacher={preacher} />
            ))}
          </View>
        )}
      </PageSection>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  pageIntro: {
    paddingTop: 44,
  },
  filterPanel: {
    gap: 18,
    padding: 24,
    borderRadius: 28,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
  },
  searchInputShell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 58,
    paddingHorizontal: 18,
    borderRadius: 18,
    backgroundColor: palette.background,
    borderWidth: 1,
    borderColor: palette.border,
  },
  searchInput: {
    flex: 1,
    ...appText('600'),
    fontSize: 16,
    color: palette.text,
    paddingVertical: 0,
  },
  filterGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  secondaryInput: {
    flexGrow: 1,
    minWidth: 180,
    minHeight: 54,
    paddingHorizontal: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: palette.border,
    backgroundColor: palette.background,
    ...appText('600'),
    fontSize: 15,
    color: palette.text,
  },
  chipRow: {
    gap: 10,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: palette.surfaceMuted,
  },
  chipSelected: {
    backgroundColor: palette.primary,
  },
  chipText: {
    ...appText('700'),
    fontSize: 14,
    color: palette.primaryDark,
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },
  resultsSection: {
    paddingTop: 34,
  },
  resultsHeader: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 22,
  },
  resultsCount: {
    ...appText('800'),
    fontSize: 18,
    color: palette.text,
  },
  resultsHint: {
    ...appText('500'),
    fontSize: 15,
    color: palette.textMuted,
  },
  emptyState: {
    padding: 32,
    borderRadius: 28,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    gap: 10,
  },
  emptyTitle: {
    ...appText('800'),
    fontSize: 22,
    color: palette.text,
  },
  emptyDescription: {
    ...appText('500'),
    fontSize: 16,
    lineHeight: 25,
    color: palette.textMuted,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
});
