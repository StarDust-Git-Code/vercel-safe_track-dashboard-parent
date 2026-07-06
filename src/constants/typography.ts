import { TextStyle } from 'react-native';

export const FontFamily = {
  headline: 'HankenGrotesk_700Bold',
  headlineSemiBold: 'HankenGrotesk_600SemiBold',
  headlineRegular: 'HankenGrotesk_400Regular',
  body: 'Inter_400Regular',
  bodySemiBold: 'Inter_600SemiBold',
};

export const Typography: Record<string, TextStyle> = {
  displayLg: {
    fontFamily: 'HankenGrotesk_700Bold',
    fontSize: 32,
    lineHeight: 40,
    letterSpacing: -0.64,
    fontWeight: '700',
  },
  headlineMd: {
    fontFamily: 'HankenGrotesk_700Bold',
    fontSize: 24,
    lineHeight: 32,
    fontWeight: '700',
  },
  headlineSm: {
    fontFamily: 'HankenGrotesk_600SemiBold',
    fontSize: 20,
    lineHeight: 28,
    fontWeight: '600',
  },
  bodyLg: {
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
  },
  bodyMd: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
  },
  labelMd: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
  },
  buttonText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '600',
  },
};
