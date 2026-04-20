import React from 'react';
import { Text, StyleSheet, TextProps, StyleProp, TextStyle } from 'react-native';
import { colors, typography } from '../../theme';

type AppTextVariant = 'title' | 'subtitle' | 'body' | 'small';

interface AppTextProps extends TextProps {
  variant?: AppTextVariant;
  style?: StyleProp<TextStyle>;
  children: React.ReactNode;
}

export default function AppText({
  variant = 'body',
  style,
  children,
  ...props
}: AppTextProps) {
  return (
    <Text style={[styles.base, styles[variant], style]} {...props}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    color: colors.text,
  },
  title: {
    fontSize: typography.title,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: typography.subtitle,
    fontWeight: '600',
    color: colors.text,
  },
  body: {
    fontSize: typography.body,
    color: colors.text,
  },
  small: {
    fontSize: typography.small,
    color: colors.textLight,
  },
});