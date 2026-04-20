import React, { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import AppText from '@/src/components/common/AppText';
import { spacing, radius } from '@/src/theme';
import { Reservation, ReservationStatus } from '../types';

interface ReservationSummaryCardProps {
  reservation?: Reservation;
  onManagePress?: () => void;
  onBookPress?: () => void;
}

function formatMealPlan(mealPlan: string): string {
  const mealPlanMap: Record<string, string> = {
    'room-only': 'Solo habitación',
    breakfast: 'Desayuno',
    'half-board': 'Media pensión',
    'full-board': 'Pensión completa',
  };

  return mealPlanMap[mealPlan] || mealPlan;
}

function getStatusColors(status: ReservationStatus) {
  const colors = {
    upcoming: {
      bg: '#DBEAFE',
      text: '#0C4A6E',
      border: '#3B82F6',
    },
    active: {
      bg: '#DCFCE7',
      text: '#15803D',
      border: '#10B981',
    },
    completed: {
      bg: '#F3F4F6',
      text: '#4B5563',
      border: '#D1D5DB',
    },
    cancelled: {
      bg: '#FEE2E2',
      text: '#7F1D1D',
      border: '#EF4444',
    },
  };

  return colors[status] || colors.upcoming;
}

function formatShortDate(date: Date | string) {
  return new Date(date).toLocaleDateString('es-MX', {
    month: 'short',
    day: 'numeric',
  });
}

function formatWeekday(date: Date | string) {
  return new Date(date).toLocaleDateString('es-MX', {
    weekday: 'short',
  });
}

function formatStatusLabel(status: ReservationStatus) {
  const labels: Record<ReservationStatus, string> = {
    upcoming: 'Próxima',
    active: 'Activa',
    completed: 'Completada',
    cancelled: 'Cancelada',
  };

  return labels[status];
}

function EmptyReservationState({
  onBookPress,
}: {
  onBookPress?: () => void;
}) {
  return (
    <View style={styles.emptyCard}>
      <View style={styles.emptyIconWrapper}>
        <AppText style={styles.emptyIcon}>✨</AppText>
      </View>

      <AppText style={styles.emptyTitle}>No tienes reservas activas</AppText>

      <AppText style={styles.emptyText}>
        Explora habitaciones y encuentra una estadía ideal para ti.
      </AppText>

      <Pressable style={styles.primaryButton} onPress={onBookPress}>
        <AppText style={styles.primaryButtonText}>🔍 Explorar habitaciones</AppText>
      </Pressable>
    </View>
  );
}

export default function ReservationSummaryCard({
  reservation,
  onManagePress,
  onBookPress,
}: ReservationSummaryCardProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 550,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 550,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim]);

  if (!reservation) {
    return (
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: translateAnim }],
        }}
      >
        <EmptyReservationState onBookPress={onBookPress} />
      </Animated.View>
    );
  }

  const statusColors = getStatusColors(reservation.status);

  const imageSource = useMemo(() => {
    if (reservation.room.image) {
      return { uri: reservation.room.image };
    }

    return {
      uri: 'https://via.placeholder.com/600x320?text=Habitacion',
    };
  }, [reservation.room.image]);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: fadeAnim,
          transform: [{ translateY: translateAnim }],
        },
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: statusColors.bg,
              borderLeftColor: statusColors.border,
            },
          ]}
        >
          <AppText style={styles.statusIcon}>🏨</AppText>
          <AppText style={[styles.statusText, { color: statusColors.text }]}>
            {formatStatusLabel(reservation.status)}
          </AppText>
        </View>

        <AppText style={styles.confirmationText}>
          Conf: <AppText style={styles.confirmationStrong}>{reservation.confirmationNumber}</AppText>
        </AppText>
      </View>

      <View style={styles.imageContainer}>
        <Image source={imageSource} style={styles.image} resizeMode="cover" />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.14)']}
          style={styles.imageOverlay}
        />
        <View style={styles.imageBadge}>
          <AppText style={styles.imageBadgeText}>⭐ Premium</AppText>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.roomHeader}>
          <View style={styles.roomTextBlock}>
            <AppText style={styles.roomName}>{reservation.room.name}</AppText>
            <AppText style={styles.roomNumber}>
              Habitación #{reservation.room.number}
            </AppText>
          </View>

          <View style={styles.capacityBadge}>
            <AppText style={styles.capacityText}>
              {reservation.guests} {reservation.guests === 1 ? 'huésped' : 'huéspedes'}
            </AppText>
          </View>
        </View>

        <View style={styles.timelineCard}>
          <View style={styles.dateBox}>
            <AppText style={styles.dateLabel}>CHECK-IN</AppText>
            <AppText style={styles.dateValue}>
              {formatShortDate(reservation.checkIn)}
            </AppText>
            <AppText style={styles.dateDay}>
              {formatWeekday(reservation.checkIn)}
            </AppText>
          </View>

          <View style={styles.timelineConnector}>
            <View style={styles.timelineLine} />
            <View style={styles.nightsBadge}>
              <AppText style={styles.nightsText}>{reservation.nights}N</AppText>
            </View>
          </View>

          <View style={styles.dateBox}>
            <AppText style={styles.dateLabel}>CHECK-OUT</AppText>
            <AppText style={styles.dateValue}>
              {formatShortDate(reservation.checkOut)}
            </AppText>
            <AppText style={styles.dateDay}>
              {formatWeekday(reservation.checkOut)}
            </AppText>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <AppText style={styles.statIcon}>🍽️</AppText>
            <View>
              <AppText style={styles.statLabel}>Plan</AppText>
              <AppText style={styles.statValue}>
                {formatMealPlan(reservation.mealPlan)}
              </AppText>
            </View>
          </View>

          <View style={styles.statBox}>
            <AppText style={styles.statIcon}>💰</AppText>
            <View>
              <AppText style={styles.statLabel}>Total</AppText>
              <AppText style={styles.statValue}>${reservation.totalPrice}</AppText>
            </View>
          </View>
        </View>

        {reservation.specialRequests ? (
          <View style={styles.requestsBox}>
            <AppText style={styles.requestsIcon}>📝</AppText>
            <AppText style={styles.requestsText}>
              {reservation.specialRequests}
            </AppText>
          </View>
        ) : null}

        <Pressable style={styles.manageButton} onPress={onManagePress}>
          <AppText style={styles.manageButtonText}>Administrar reserva</AppText>
          <AppText style={styles.manageArrow}>→</AppText>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl ?? 20,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: spacing.lg ?? 20,
  },
  emptyCard: {
    borderRadius: radius.xl ?? 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 32,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginBottom: spacing.lg ?? 20,
  },
  emptyIconWrapper: {
    width: 76,
    height: 76,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFEDD5',
    marginBottom: 16,
  },
  emptyIcon: {
    fontSize: 34,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
    textAlign: 'center',
  },
  emptyText: {
    marginTop: 10,
    marginBottom: 18,
    fontSize: 14,
    lineHeight: 22,
    color: '#6B7280',
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#FF8C00',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 10,
    borderLeftWidth: 3,
  },
  statusIcon: {
    fontSize: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  confirmationText: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '600',
  },
  confirmationStrong: {
    fontSize: 12,
    color: '#4B5563',
    fontWeight: '800',
  },
  imageContainer: {
    position: 'relative',
    height: 190,
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  imageBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255,140,0,0.95)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  imageBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  content: {
    padding: 18,
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
    gap: 12,
  },
  roomTextBlock: {
    flex: 1,
  },
  roomName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F2937',
  },
  roomNumber: {
    marginTop: 4,
    fontSize: 13,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  capacityBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
  },
  capacityText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
  },
  timelineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    marginBottom: 16,
  },
  dateBox: {
    flex: 1,
    alignItems: 'center',
  },
  dateLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9CA3AF',
    letterSpacing: 0.5,
  },
  dateValue: {
    marginTop: 6,
    fontSize: 17,
    fontWeight: '800',
    color: '#1F2937',
  },
  dateDay: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  timelineConnector: {
    alignItems: 'center',
    marginHorizontal: 12,
  },
  timelineLine: {
    width: 2,
    height: 38,
    backgroundColor: '#FF8C00',
    opacity: 0.7,
    borderRadius: 999,
  },
  nightsBadge: {
    marginTop: 8,
    backgroundColor: '#FF8C00',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  nightsText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
  },
  statIcon: {
    fontSize: 18,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
  },
  statValue: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
  },
  requestsBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#FEF3C7',
    borderLeftWidth: 4,
    borderLeftColor: '#FF8C00',
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  requestsIcon: {
    fontSize: 18,
  },
  requestsText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
    color: '#92400E',
    fontWeight: '500',
  },
  manageButton: {
    marginTop: 4,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#1F4E78',
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  manageButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  manageArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
  },
});