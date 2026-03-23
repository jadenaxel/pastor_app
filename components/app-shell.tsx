import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Href, Link } from 'expo-router';
import { ReactNode } from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { contentWidth, fontFamily, palette } from '@/constants/app-theme';

type AppRoute = '/' | '/predicadores' | '/actividades' | '/perfil';

type AppShellProps = {
  activeRoute: AppRoute;
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

type PageSectionProps = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
};

type SectionHeadingProps = {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: Href;
};

const navItems: Array<{ label: string; href: AppRoute }> = [
  { label: 'INICIO', href: '/' },
  { label: 'PREDICADORES', href: '/predicadores' },
  { label: 'ACTIVIDADES', href: '/actividades' },
];

export function AppShell({ activeRoute, children, contentContainerStyle }: AppShellProps) {
  const { width } = useWindowDimensions();
  const stacked = width < 980;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.background}>
        <View pointerEvents="none" style={styles.glowLeft} />
        <View pointerEvents="none" style={styles.glowRight} />
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollContent, contentContainerStyle]}
          showsVerticalScrollIndicator={false}>
          <View style={styles.headerShell}>
            <View style={[styles.header, stacked && styles.headerStacked]}>
              <Link href="/" asChild>
                <Pressable style={styles.brandBlock}>
                  <View style={styles.brandIcon}>
                    <MaterialCommunityIcons
                      name="book-open-page-variant-outline"
                      size={28}
                      color={palette.primaryDark}
                    />
                    <MaterialCommunityIcons
                      name="fire"
                      size={15}
                      color={palette.primaryDark}
                      style={styles.brandFlame}
                    />
                  </View>
                  <View style={styles.brandTextBlock}>
                    <Text style={styles.brandTitle}>Iglesia Adventista</Text>
                    <Text style={styles.brandTitle}>del Septimo Dia</Text>
                  </View>
                </Pressable>
              </Link>

              <View style={[styles.headerActions, stacked && styles.headerActionsStacked]}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.navRow}>
                  {navItems.map((item) => {
                    const active = item.href === activeRoute;

                    return (
                      <Link key={item.href} href={item.href} asChild>
                        <Pressable style={[styles.navItem, active && styles.navItemActive]}>
                          <Text style={[styles.navItemText, active && styles.navItemTextActive]}>
                            {item.label}
                          </Text>
                        </Pressable>
                      </Link>
                    );
                  })}
                </ScrollView>

                <Link href="/perfil" asChild>
                  <Pressable style={styles.userPill}>
                    <Text style={styles.userPillText}>ydiaz</Text>
                    <Feather name="chevron-down" size={16} color="#FFFFFF" />
                  </Pressable>
                </Link>
              </View>
            </View>
          </View>

          {children}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

export function PageSection({ children, style }: PageSectionProps) {
  return <View style={[styles.section, style]}>{children}</View>;
}

export function SectionHeading({
  title,
  description,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  return (
    <View style={styles.sectionHeader}>
      <View style={styles.sectionHeadingText}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {description ? <Text style={styles.sectionDescription}>{description}</Text> : null}
      </View>

      {actionLabel && actionHref ? (
        <Link href={actionHref} asChild>
          <Pressable>
            <Text style={styles.sectionAction}>{actionLabel}</Text>
          </Pressable>
        </Link>
      ) : null}
    </View>
  );
}

export function appText(weight: TextStyle['fontWeight'] = '500'): TextStyle {
  return {
    fontFamily,
    fontWeight: weight,
  };
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: palette.background,
  },
  background: {
    flex: 1,
    backgroundColor: palette.background,
  },
  glowLeft: {
    position: 'absolute',
    top: -120,
    left: -120,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#D9E5FF',
    opacity: 0.55,
  },
  glowRight: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#F3E8D4',
    opacity: 0.55,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 48,
  },
  headerShell: {
    borderBottomWidth: 1,
    borderBottomColor: palette.border,
    backgroundColor: 'rgba(255,255,255,0.88)',
  },
  header: {
    width: '100%',
    maxWidth: contentWidth,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingVertical: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 20,
  },
  headerStacked: {
    alignItems: 'flex-start',
    flexDirection: 'column',
  },
  brandBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  brandIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EAF0FF',
  },
  brandFlame: {
    position: 'absolute',
    top: 8,
    right: 12,
  },
  brandTextBlock: {
    gap: 2,
  },
  brandTitle: {
    ...appText('700'),
    fontSize: 16,
    color: '#1F4A8E',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  headerActionsStacked: {
    width: '100%',
    justifyContent: 'space-between',
  },
  navRow: {
    gap: 10,
    alignItems: 'center',
  },
  navItem: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 999,
  },
  navItemActive: {
    backgroundColor: palette.primarySoft,
  },
  navItemText: {
    ...appText('700'),
    fontSize: 14,
    color: palette.text,
  },
  navItemTextActive: {
    color: palette.primary,
  },
  userPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: '#020305',
  },
  userPillText: {
    ...appText('700'),
    fontSize: 15,
    color: '#FFFFFF',
  },
  section: {
    width: '100%',
    maxWidth: contentWidth,
    alignSelf: 'center',
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 26,
  },
  sectionHeadingText: {
    flex: 1,
    gap: 8,
  },
  sectionTitle: {
    ...appText('800'),
    fontSize: 28,
    color: palette.text,
  },
  sectionDescription: {
    ...appText('500'),
    fontSize: 17,
    lineHeight: 26,
    color: palette.textMuted,
  },
  sectionAction: {
    ...appText('700'),
    fontSize: 16,
    color: '#92A2FF',
  },
});
