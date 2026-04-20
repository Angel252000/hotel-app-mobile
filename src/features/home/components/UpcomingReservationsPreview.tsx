import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import AppText from '../../../components/common/AppText';
import { colors, spacing } from '../../../theme';
import { Reservation } from '../types';

interface UpcomingReservationsPreviewProps {
  reservations: Reservation[];
  onViewAllPress?: () => void;
}

export default function UpcomingReservationsPreview({
  reservations,
  onViewAllPress,
}: UpcomingReservationsPreviewProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <AppText variant="subtitle">Próximas estancias</AppText>

        <Pressable onPress={onViewAllPress}>
          <AppText variant="small" style={styles.link}>
            Ver todo →
          </AppText>
        </Pressable>
      </View>

      <View style={styles.list}>
        {reservations.map((reservation, index) => {
          const checkIn = reservation.checkIn.toLocaleDateString('es-MX', {
            month: 'short',
            day: 'numeric',
          });

          const checkOut = reservation.checkOut.toLocaleDateString('es-MX', {
            month: 'short',
            day: 'numeric',
          });

          return (
            <View
              key={reservation.id}
              style={[
                styles.item,
                index === reservations.length - 1 && styles.lastItem,
              ]}
            >
              <View style={styles.left}>
                <AppText variant="small" style={styles.emoji}>
                  🏨
                </AppText>

                <View style={styles.info}>
                  <AppText variant="small">{reservation.room.name}</AppText>
                  <AppText variant="small" style={styles.secondaryText}>
                    {checkIn} - {checkOut}
                  </AppText>
                </View>
              </View>

              <AppText variant="small" style={styles.price}>
                ${reservation.totalPrice}
              </AppText>
            </View>
          );
        })}
      </View>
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
  link: {
    color: colors.primary,
  },
  list: {
    gap: spacing.sm,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  lastItem: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  emoji: {
    fontSize: 22,
  },
  info: {
    gap: 4,
    flex: 1,
  },
  secondaryText: {
    color: colors.textLight,
  },
  price: {
    color: colors.primary,
  },
});