import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import AppText from '@/src/components/common/AppText';
import { ReservationStatus } from '@/src/types/reservation';

interface StatusConfig {
  icon: string;
  label: string;
  bg: string;
  text: string;
  border: string;
  pulse: boolean;
}

const STATUS_CONFIG: Record<ReservationStatus, StatusConfig> = {
  active: {
    icon: '⏳',
    label: 'En progreso',
    bg: '#DBEAFE',
    text: '#1D4ED8',
    border: '#3B82F6',
    pulse: true,
  },
  upcoming: {
    icon: '📅',
    label: 'Próxima',
    bg: '#FEF3C7',
    text: '#B45309',
    border: '#F59E0B',
    pulse: false,
  },
  completed: {
    icon: '✅',
    label: 'Completada',
    bg: '#DCFCE7',
    text: '#15803D',
    border: '#22C55E',
    pulse: false,
  },
  cancelled: {
    icon: '✕',
    label: 'Cancelada',
    bg: '#FEE2E2',
    text: '#B91C1C',
    border: '#EF4444',
    pulse: false,
  },
};

interface StayStatusBadgeProps {
  status: ReservationStatus;
  daysInfo?: string;
  size?: 'sm' | 'md';
}

export default function StayStatusBadge({ status, daysInfo, size = 'md' }: StayStatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!config.pulse) return;
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.4, duration: 900, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 900, useNativeDriver: true }),
      ])
    );
    anim.start();
    return () => anim.stop();
  }, [config.pulse, opacity]);

  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg, borderColor: config.border },
        isSmall && styles.badgeSm,
      ]}
    >
      {config.pulse && (
        <Animated.View
          style={[styles.pulseIndicator, { backgroundColor: config.border, opacity }]}
        />
      )}
      <AppText style={[styles.icon, isSmall && styles.iconSm]}>{config.icon}</AppText>
      <AppText style={[styles.label, { color: config.text }, isSmall && styles.labelSm]}>
        {config.label}
      </AppText>
      {daysInfo ? (
        <AppText style={[styles.days, { color: config.text }]}>· {daysInfo}</AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeSm: { paddingHorizontal: 8, paddingVertical: 4 },
  pulseIndicator: {
    width: 6,
    height: 6,
    borderRadius: 999,
    marginRight: 2,
  },
  icon: { fontSize: 13 },
  iconSm: { fontSize: 11 },
  label: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  labelSm: { fontSize: 11 },
  days: { fontSize: 12, fontWeight: '600' },
});
