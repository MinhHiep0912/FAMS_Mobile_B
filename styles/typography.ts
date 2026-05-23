import { Platform } from 'react-native';

export const typography = {
  // Font families
  fontFamily: {
    regular: Platform.OS === 'ios' ? 'System' : 'Roboto',
    medium: Platform.OS === 'ios' ? 'System' : 'Roboto-Medium',
    bold: Platform.OS === 'ios' ? 'System' : 'Roboto-Bold',
  },
  
  // Font sizes
  size: {
    xs: 11,
    sm: 13,
    md: 15,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  },
  
  // Line heights
  lineHeight: {
    xs: 16,
    sm: 18,
    md: 20,
    base: 22,
    lg: 24,
    xl: 28,
    '2xl': 32,
    '3xl': 36,
  },
};

// Text styles
export const textStyles = {
  heading1: {
    fontSize: typography.size['4xl'],
    fontWeight: '700',
    lineHeight: typography.lineHeight['3xl'],
  },
  heading2: {
    fontSize: typography.size['2xl'],
    fontWeight: '700',
    lineHeight: typography.lineHeight['2xl'],
  },
  heading3: {
    fontSize: typography.size.xl,
    fontWeight: '600',
    lineHeight: typography.lineHeight.lg,
  },
  bodyLarge: {
    fontSize: typography.size.base,
    fontWeight: '400',
    lineHeight: typography.lineHeight.base,
  },
  body: {
    fontSize: typography.size.md,
    fontWeight: '400',
    lineHeight: typography.lineHeight.md,
  },
  bodySmall: {
    fontSize: typography.size.sm,
    fontWeight: '400',
    lineHeight: typography.lineHeight.sm,
  },
  caption: {
    fontSize: typography.size.xs,
    fontWeight: '400',
    lineHeight: typography.lineHeight.xs,
  },
  button: {
    fontSize: typography.size.base,
    fontWeight: '600',
    lineHeight: typography.lineHeight.base,
  },
};
