import { router } from 'expo-router';
import { ImageBackground, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useState } from 'react';

import { AppShell, PageSection, SectionHeading, appText } from '@/components/app-shell';
import { FilterField } from '@/components/filter-field';
import { PreacherCard } from '@/components/preacher-card';
import { StepCard } from '@/components/step-card';
import { palette, softShadow } from '@/constants/app-theme';
import { activities, heroImage, howItWorks, preachers } from '@/constants/mock-data';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const compact = width < 920;
  const veryCompact = width < 720;
  const [association, setAssociation] = useState('Asociacion Central');
  const [zone, setZone] = useState('Zona Norte');
  const [district, setDistrict] = useState('Distrito Esperanza');
  const [church, setChurch] = useState('Iglesia Betel');

  const featuredPreachers = preachers.slice(0, 3);

  const handleSearch = () => {
    router.push({
      pathname: '/predicadores',
      params: {
        association,
        zone,
        district,
        church,
      },
    });
  };

  return (
    <AppShell activeRoute="/">
      <View style={styles.heroShell}>
        <ImageBackground source={{ uri: heroImage }} style={styles.hero} imageStyle={styles.heroImage}>
          <View style={styles.heroOverlay} />
          <PageSection style={styles.heroContentShell}>
            <View style={[styles.heroContent, compact && styles.heroContentCompact]}>
              <Text style={styles.heroEyebrow}>ORGANIZACION DE PREDICA</Text>
              <Text
                style={[
                  styles.heroTitle,
                  { fontSize: veryCompact ? 42 : 62, lineHeight: veryCompact ? 50 : 70 },
                  compact && styles.heroTextCompact,
                ]}>
                Predicadores y Laicos
              </Text>
              <Text
                style={[
                  styles.heroSubtitle,
                  { fontSize: veryCompact ? 30 : 42, lineHeight: veryCompact ? 38 : 50 },
                  compact && styles.heroTextCompact,
                ]}>
                adventistas al alcance de tu iglesia
              </Text>
              <Text
                style={[
                  styles.heroDescription,
                  { fontSize: veryCompact ? 17 : 20, lineHeight: veryCompact ? 28 : 32 },
                  compact && styles.heroTextCompact,
                ]}>
                Conecta con predicadores experimentados para eventos, congresos y programas especiales
                de tu congregacion.
              </Text>

              <View style={styles.heroStats}>
                <View style={styles.heroStatCard}>
                  <Text style={styles.heroStatValue}>{preachers.length}</Text>
                  <Text style={styles.heroStatLabel}>predicadores activos</Text>
                </View>
                <View style={styles.heroStatCard}>
                  <Text style={styles.heroStatValue}>12</Text>
                  <Text style={styles.heroStatLabel}>distritos conectados</Text>
                </View>
                <View style={styles.heroStatCard}>
                  <Text style={styles.heroStatValue}>{activities.length}</Text>
                  <Text style={styles.heroStatLabel}>actividades registradas</Text>
                </View>
              </View>
            </View>
          </PageSection>
        </ImageBackground>
      </View>

      <PageSection style={styles.searchSection}>
        <View
          style={[
            styles.searchCard,
            { marginTop: veryCompact ? -48 : -74 },
            compact && styles.searchCardCompact,
          ]}>
          <FilterField
            label="Asociacion"
            value={association}
            onChangeText={setAssociation}
            placeholder="Selecciona una asociacion"
          />
          <FilterField
            label="Zona"
            value={zone}
            onChangeText={setZone}
            placeholder="Selecciona una zona"
          />
          <FilterField
            label="Distrito"
            value={district}
            onChangeText={setDistrict}
            placeholder="Selecciona un distrito"
          />
          <FilterField
            label="Iglesia"
            value={church}
            onChangeText={setChurch}
            placeholder="Selecciona una iglesia"
          />

          <Pressable onPress={handleSearch} style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Buscar</Text>
          </Pressable>
        </View>
      </PageSection>

      <PageSection style={styles.bodySection}>
        <SectionHeading
          title="Ultimos Predicadores"
          description="Perfiles sugeridos para comenzar rapido con tu planificacion."
          actionLabel="Ver todos"
          actionHref="/predicadores"
        />

        <View style={styles.preacherGrid}>
          {featuredPreachers.map((preacher) => (
            <PreacherCard key={preacher.id} preacher={preacher} compact />
          ))}
        </View>
      </PageSection>

      <PageSection style={styles.bodySection}>
        <SectionHeading
          title="Como funciona"
          description="Una experiencia pensada para ubicar, contactar y confirmar actividades sin friccion."
        />

        <View style={styles.stepsGrid}>
          {howItWorks.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              icon={step.icon as 'search' | 'mail' | 'calendar'}
              title={step.title}
              description={step.description}
            />
          ))}
        </View>
      </PageSection>

      <PageSection style={styles.ctaSection}>
        <View style={styles.ctaCard}>
          <View style={styles.ctaTextBlock}>
            <Text style={styles.ctaTitle}>Planifica la proxima actividad de tu iglesia con mas orden.</Text>
            <Text style={styles.ctaDescription}>
              Administra predicadores, fechas y solicitudes desde una misma experiencia visual y simple.
            </Text>
          </View>

          <Pressable onPress={() => router.push('/actividades')} style={styles.ctaButton}>
            <Text style={styles.ctaButtonText}>Ver calendario</Text>
          </Pressable>
        </View>
      </PageSection>
    </AppShell>
  );
}

const styles = StyleSheet.create({
  heroShell: {
    paddingTop: 28,
  },
  hero: {
    minHeight: 560,
    justifyContent: 'center',
  },
  heroImage: {
    borderRadius: 0,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: palette.overlay,
  },
  heroContentShell: {
    paddingTop: 48,
    paddingBottom: 140,
  },
  heroContent: {
    width: '100%',
    maxWidth: 740,
    gap: 18,
    alignSelf: 'center',
    alignItems: 'center',
  },
  heroContentCompact: {
    alignItems: 'flex-start',
  },
  heroEyebrow: {
    ...appText('700'),
    fontSize: 13,
    letterSpacing: 2,
    color: '#DCE6FF',
  },
  heroTitle: {
    ...appText('800'),
    fontSize: 62,
    lineHeight: 70,
    textAlign: 'center',
    color: '#DCE4FF',
  },
  heroSubtitle: {
    ...appText('800'),
    fontSize: 42,
    lineHeight: 50,
    textAlign: 'center',
    color: '#FFFFFF',
  },
  heroDescription: {
    ...appText('500'),
    maxWidth: 680,
    fontSize: 20,
    lineHeight: 32,
    textAlign: 'center',
    color: 'rgba(255,255,255,0.88)',
  },
  heroStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
    marginTop: 10,
  },
  heroStatCard: {
    minWidth: 176,
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    gap: 4,
  },
  heroStatValue: {
    ...appText('800'),
    fontSize: 28,
    color: '#FFFFFF',
  },
  heroStatLabel: {
    ...appText('600'),
    fontSize: 14,
    color: 'rgba(255,255,255,0.78)',
  },
  searchSection: {
    marginTop: 0,
  },
  searchCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: 18,
    padding: 24,
    borderRadius: 28,
    backgroundColor: palette.surface,
    borderWidth: 1,
    borderColor: palette.border,
    ...softShadow,
  },
  searchCardCompact: {
    paddingBottom: 24,
  },
  heroTextCompact: {
    textAlign: 'left',
  },
  searchButton: {
    minHeight: 58,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    backgroundColor: palette.accent,
  },
  searchButtonText: {
    ...appText('800'),
    fontSize: 16,
    color: '#FFFFFF',
  },
  bodySection: {
    paddingTop: 46,
  },
  preacherGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  stepsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 26,
    paddingTop: 14,
  },
  ctaSection: {
    paddingTop: 52,
  },
  ctaCard: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 18,
    padding: 28,
    borderRadius: 30,
    backgroundColor: palette.darkCard,
  },
  ctaTextBlock: {
    flex: 1,
    minWidth: 240,
    gap: 8,
  },
  ctaTitle: {
    ...appText('800'),
    fontSize: 28,
    lineHeight: 36,
    color: '#FFFFFF',
  },
  ctaDescription: {
    ...appText('500'),
    fontSize: 16,
    lineHeight: 25,
    color: 'rgba(255,255,255,0.72)',
  },
  ctaButton: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 18,
    backgroundColor: palette.primary,
  },
  ctaButtonText: {
    ...appText('700'),
    fontSize: 16,
    color: '#FFFFFF',
  },
});
