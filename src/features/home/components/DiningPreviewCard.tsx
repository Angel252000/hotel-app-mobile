import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/common/AppText';
import { colors, spacing } from '../../../theme';
import { DiningExperience } from '../types';

interface DiningPreviewCardProps {
  dining: DiningExperience;
  onPress?: () => void;
}

export default function DiningPreviewCard({
  dining,
  onPress,
}: DiningPreviewCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <AppText variant="subtitle">🍽️ Dining</AppText>

        <View style={styles.badge}>
          <AppText variant="small" style={styles.badgeText}>
            {dining.time}
          </AppText>
        </View>
      </View>

      <View style={styles.content}>
        <AppText variant="subtitle">{dining.name}</AppText>

        <AppText variant="small" style={styles.secondaryText}>
          {dining.location}
        </AppText>

        <AppText variant="small" style={styles.secondaryText}>
          Huéspedes: {dining.guests}
        </AppText>
      </View>

      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <AppText variant="small" style={styles.buttonText}>
          Ver detalles
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: colors.primaryText,
  },
  content: {
    gap: spacing.xs ?? 6,
  },
  secondaryText: {
    color: colors.textLight,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: colors.primaryText,
  },
});