import React from 'react';
import { View, StyleSheet } from 'react-native';
import AppText from '../../../components/common/AppText';
import { colors, spacing } from '../../../theme';
import { User } from '../types';

interface HomeHeaderProps {
  user: User;
  greeting?: string;
}

export default function HomeHeader({ user, greeting }: HomeHeaderProps) {
  const getTimeBasedGreeting = (): string => {
    const hour = new Date().getHours();

    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const displayGreeting = greeting || getTimeBasedGreeting();
  const firstName = user.name.split(' ')[0];

  const currentDate = new Date().toLocaleDateString('es-MX', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <AppText variant="title">
          {displayGreeting}, {firstName}
        </AppText>

        <AppText variant="small">
          Gestiona tu hospedaje, reservas y experiencias fácilmente.
        </AppText>

        <AppText variant="small" style={styles.date}>
          {currentDate}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  content: {
    gap: spacing.sm,
  },
  date: {
    color: colors.textLight,
  },
});