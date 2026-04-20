import React from 'react';
import { StyleSheet, View } from 'react-native';

import AppText from '@/src/components/common/AppText';
import { spacing, radius } from '@/src/theme';

type DividerVariant = 'default' | 'subtle' | 'bold';

interface HomeSectionDividerProps {
  title?: string;
  subtitle?: string;
  icon?: string;
  variant?: DividerVariant;
}

export default function HomeSectionDivider({
  title,
  subtitle,
  icon,
  variant = 'default',
}: HomeSectionDividerProps) {
  const lineStyle = [
    styles.line,
    variant === 'subtle' && styles.lineSubtle,
    variant === 'bold' && styles.lineBold,
  ];

  return (
    <View style={styles.container}>
      <View style={lineStyle} />

      {(title || icon) && (
        <View style={styles.content}>
          {icon ? (
            <View style={styles.iconWrapper}>
              <AppText style={styles.icon}>{icon}</AppText>
            </View>
          ) : null}

          <View style={styles.textWrapper}>
            {title ? <AppText style={styles.title}>{title}</AppText> : null}
            {subtitle ? (
              <AppText style={styles.subtitle}>{subtitle}</AppText>
            ) : null}
          </View>
        </View>
      )}

      <View style={lineStyle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg ?? 20,
    gap: 12,
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: '#D1D5DB',
    opacity: 0.8,
    borderRadius: 999,
  },
  lineSubtle: {
    height: 1,
    backgroundColor: '#E5E7EB',
    opacity: 0.9,
  },
  lineBold: {
    height: 3,
    backgroundColor: '#FF8C00',
    opacity: 1,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    maxWidth: '70%',
  },
  iconWrapper: {
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 20,
  },
  textWrapper: {
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#9CA3AF',
    marginTop: 2,
    textAlign: 'center',
  },
});