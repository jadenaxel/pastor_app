import { Platform } from 'react-native';

export const palette = {
  background: '#F6F8FC',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF3FF',
  surfaceWarm: '#F7F3EA',
  text: '#1B2740',
  textMuted: '#6F7B91',
  textSoft: '#95A0B4',
  primary: '#4F6EF7',
  primaryDark: '#3356E6',
  primarySoft: '#E5ECFF',
  accent: '#A7C0C8',
  accentDark: '#6F97A5',
  success: '#26B07E',
  warning: '#F0B56B',
  border: '#E2E8F4',
  borderStrong: '#CBD5E7',
  darkCard: '#111B34',
  darkCardSoft: '#1E2A49',
  shadow: 'rgba(28, 41, 82, 0.12)',
  overlay: 'rgba(11, 20, 39, 0.58)',
};

export const fontFamily = Platform.select({
  web: 'Manrope',
  default: 'Manrope',
});

export const contentWidth = 1180;

export const softShadow = {
  shadowColor: '#1C2952',
  shadowOpacity: 0.12,
  shadowRadius: 24,
  shadowOffset: {
    width: 0,
    height: 14,
  },
  elevation: 10,
};
