import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AppText from '@/src/components/common/AppText';
import StayStatusBadge from './StayStatusBadge';
import { Reservation } from '@/src/types/reservation';
import { cancelReservation, formatShortDate, getMealPlanLabel, submitReview } from '@/src/services/reservationService';
import { radius, spacing } from '@/src/theme';

interface ReservationCardProps {
  reservation: Reservation;
  index?: number;
  onUpdated?: () => void;
}

function StarPicker({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <View style={styles.starPicker}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Pressable key={i} onPress={() => onChange(i)} style={styles.starBtn}>
          <AppText style={[styles.starPick, i <= value && styles.starPickFilled]}>★</AppText>
        </Pressable>
      ))}
    </View>
  );
}

function ReviewModal({
  reservation,
  visible,
  onClose,
  onSubmitted,
}: {
  reservation: Reservation;
  visible: boolean;
  onClose: () => void;
  onSubmitted: () => void;
}) {
  const [rating, setRating] = useState(reservation.rating ?? 0);
  const [text, setText] = useState(reservation.reviewText ?? '');

  function handleSubmit() {
    if (rating === 0) {
      Alert.alert('Selecciona una calificación', 'Por favor elige entre 1 y 5 estrellas.');
      return;
    }
    submitReview({ reservationId: reservation.id, rating, text });
    onSubmitted();
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={styles.reviewSheet}>
        <View style={styles.sheetHandle} />
        <AppText style={styles.reviewTitle}>
          {reservation.reviewed ? 'Editar reseña' : '⭐ Calificar estadía'}
        </AppText>
        <AppText style={styles.reviewRoom}>{reservation.roomName}</AppText>

        <StarPicker value={rating} onChange={setRating} />

        <TextInput
          style={styles.reviewInput}
          placeholder="Cuéntanos tu experiencia (opcional)"
          placeholderTextColor="#9CA3AF"
          value={text}
          onChangeText={setText}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
          maxLength={500}
        />
        <AppText style={styles.charCount}>{text.length}/500</AppText>

        <Pressable style={styles.submitBtn} onPress={handleSubmit}>
          <AppText style={styles.submitBtnText}>
            {reservation.reviewed ? 'Actualizar reseña' : 'Enviar reseña'}
          </AppText>
        </Pressable>
      </View>
    </Modal>
  );
}

function getDaysInfoLabel(r: Reservation): string | undefined {
  if (r.status === 'active' && r.daysRemaining != null) {
    return `${r.daysRemaining} día${r.daysRemaining !== 1 ? 's' : ''} restante${r.daysRemaining !== 1 ? 's' : ''}`;
  }
  if (r.status === 'upcoming' && r.daysUntil != null) {
    return `en ${r.daysUntil} día${r.daysUntil !== 1 ? 's' : ''}`;
  }
  return undefined;
}

export default function ReservationCard({ reservation: r, index = 0, onUpdated }: ReservationCardProps) {
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(16)).current;
  const [reviewOpen, setReviewOpen] = useState(false);
  const [localR, setLocalR] = useState(r);

  useEffect(() => {
    setLocalR(r);
  }, [r]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 400,
        delay: index * 60,
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 400,
        delay: index * 60,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, slide, index]);

  function handleCancel() {
    Alert.alert(
      'Cancelar reserva',
      `¿Estás seguro de cancelar ${localR.roomName}?\n\nReembolso completo de $${localR.totalPrice}.`,
      [
        { text: 'No, mantener', style: 'cancel' },
        {
          text: 'Sí, cancelar',
          style: 'destructive',
          onPress: () => {
            cancelReservation(localR.id);
            onUpdated?.();
          },
        },
      ]
    );
  }

  const isCancellable = localR.status === 'upcoming';
  const isReviewable = localR.status === 'completed';

  return (
    <Animated.View
      style={[styles.wrapper, { opacity: fade, transform: [{ translateY: slide }] }]}
    >
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: localR.roomImage }} style={styles.image} resizeMode="cover" />
        <LinearGradient
          colors={['rgba(0,0,0,0.18)', 'transparent', 'transparent', 'rgba(0,0,0,0.4)']}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.imageBadgeRow}>
          <StayStatusBadge
            status={localR.status}
            daysInfo={getDaysInfoLabel(localR)}
            size="sm"
          />
          {localR.discount != null && localR.discount > 0 && (
            <View style={styles.discountBadge}>
              <AppText style={styles.discountText}>-{localR.discount}% OFF</AppText>
            </View>
          )}
        </View>
        <View style={styles.imageBottom}>
          <AppText style={styles.confCode}>📋 {localR.confirmationCode}</AppText>
        </View>
      </View>

      {/* Body */}
      <View style={styles.body}>
        {/* Room title */}
        <View style={styles.titleRow}>
          <View style={styles.titleBlock}>
            <AppText style={styles.roomName}>{localR.roomName}</AppText>
            <AppText style={styles.hotelLine}>
              🏨 {localR.hotelName} · 📍 {localR.location}
            </AppText>
          </View>
          <View style={styles.roomNumBadge}>
            <AppText style={styles.roomNumText}>#{localR.roomNumber}</AppText>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.timeline}>
          <View style={styles.dateBox}>
            <AppText style={styles.dateLabel}>CHECK-IN</AppText>
            <AppText style={styles.dateValue}>{formatShortDate(localR.checkIn)}</AppText>
            <AppText style={styles.dateTime}>{localR.checkInTime}</AppText>
          </View>
          <View style={styles.connector}>
            <View style={styles.connectorLine} />
            <View style={styles.nightsBubble}>
              <AppText style={styles.nightsText}>{localR.nights}N</AppText>
            </View>
          </View>
          <View style={styles.dateBox}>
            <AppText style={styles.dateLabel}>CHECK-OUT</AppText>
            <AppText style={styles.dateValue}>{formatShortDate(localR.checkOut)}</AppText>
            <AppText style={styles.dateTime}>{localR.checkOutTime}</AppText>
          </View>
        </View>

        {/* Guest info row */}
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <AppText style={styles.infoIcon}>👥</AppText>
            <AppText style={styles.infoText}>
              {localR.guests} huésped{localR.guests !== 1 ? 'es' : ''}
            </AppText>
          </View>
          <View style={styles.infoItem}>
            <AppText style={styles.infoIcon}>🍽️</AppText>
            <AppText style={styles.infoText}>{getMealPlanLabel(localR.mealPlan)}</AppText>
          </View>
          <View style={styles.infoItem}>
            <AppText style={styles.infoIcon}>🏷️</AppText>
            <AppText style={styles.infoText}>{localR.roomCategory}</AppText>
          </View>
        </View>

        {/* Amenities */}
        <View style={styles.amenitiesRow}>
          {localR.amenities.slice(0, 4).map((a) => (
            <View key={a} style={styles.amenityChip}>
              <AppText style={styles.amenityText}>{a}</AppText>
            </View>
          ))}
          {localR.amenities.length > 4 && (
            <View style={[styles.amenityChip, styles.moreChip]}>
              <AppText style={styles.moreText}>+{localR.amenities.length - 4}</AppText>
            </View>
          )}
        </View>

        {/* Price */}
        <View style={styles.priceRow}>
          <View>
            <AppText style={styles.priceLabel}>Total pagado</AppText>
            <AppText style={styles.priceValue}>${localR.totalPrice}</AppText>
          </View>
          <View style={styles.priceRight}>
            <AppText style={styles.pricePerNight}>${localR.price}/noche</AppText>
          </View>
        </View>

        {/* Cancelled: refund info */}
        {localR.status === 'cancelled' && localR.refundStatus && (
          <View style={styles.refundBox}>
            <AppText style={styles.refundIcon}>
              {localR.refundStatus === 'processed' ? '✅' : '⏳'}
            </AppText>
            <View>
              <AppText style={styles.refundTitle}>
                Reembolso {localR.refundStatus === 'processed' ? 'procesado' : 'en proceso'}
              </AppText>
              {localR.refundAmount != null && (
                <AppText style={styles.refundAmount}>${localR.refundAmount} devueltos</AppText>
              )}
            </View>
          </View>
        )}

        {/* Review */}
        {isReviewable && localR.reviewed && localR.rating != null && (
          <View style={styles.reviewDisplay}>
            <View style={styles.reviewStars}>
              {[1, 2, 3, 4, 5].map((i) => (
                <AppText
                  key={i}
                  style={[styles.reviewStar, i <= (localR.rating ?? 0) && styles.reviewStarFilled]}
                >
                  ★
                </AppText>
              ))}
              <AppText style={styles.reviewRatingNum}>{localR.rating}/5</AppText>
            </View>
            {localR.reviewText ? (
              <AppText style={styles.reviewText} numberOfLines={3}>
                "{localR.reviewText}"
              </AppText>
            ) : null}
          </View>
        )}

        {/* Special requests */}
        {localR.specialRequests ? (
          <View style={styles.requestBox}>
            <AppText style={styles.requestIcon}>📝</AppText>
            <AppText style={styles.requestText} numberOfLines={2}>
              {localR.specialRequests}
            </AppText>
          </View>
        ) : null}

        {/* Actions */}
        {(isCancellable || isReviewable) && (
          <View style={styles.actionsRow}>
            {isCancellable && (
              <Pressable style={styles.cancelBtn} onPress={handleCancel}>
                <AppText style={styles.cancelBtnText}>Cancelar reserva</AppText>
              </Pressable>
            )}
            {isReviewable && (
              <Pressable
                style={[styles.reviewBtn, localR.reviewed && styles.reviewBtnAlt]}
                onPress={() => setReviewOpen(true)}
              >
                <AppText style={[styles.reviewBtnText, localR.reviewed && styles.reviewBtnTextAlt]}>
                  {localR.reviewed ? '✏️ Editar reseña' : '⭐ Dejar reseña'}
                </AppText>
              </Pressable>
            )}
          </View>
        )}
      </View>

      <ReviewModal
        reservation={localR}
        visible={reviewOpen}
        onClose={() => setReviewOpen(false)}
        onSubmitted={() => {
          onUpdated?.();
        }}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: { height: 180, position: 'relative', backgroundColor: '#F3F4F6' },
  image: { width: '100%', height: '100%' },
  imageBadgeRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    gap: 8,
  },
  discountBadge: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  discountText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
  imageBottom: { position: 'absolute', bottom: 10, right: 12 },
  confCode: { color: 'rgba(255,255,255,0.9)', fontSize: 11, fontWeight: '700' },

  body: { padding: 16, gap: 12 },

  titleRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 },
  titleBlock: { flex: 1, gap: 4 },
  roomName: { fontSize: 17, fontWeight: '800', color: '#111827' },
  hotelLine: { fontSize: 12, color: '#6B7280', fontWeight: '500' },
  roomNumBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  roomNumText: { fontSize: 12, fontWeight: '700', color: '#6B7280' },

  timeline: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 14,
  },
  dateBox: { flex: 1, alignItems: 'center', gap: 4 },
  dateLabel: { fontSize: 10, fontWeight: '800', color: '#9CA3AF', letterSpacing: 0.5 },
  dateValue: { fontSize: 16, fontWeight: '800', color: '#111827' },
  dateTime: { fontSize: 11, color: '#9CA3AF', fontWeight: '500' },
  connector: { alignItems: 'center', marginHorizontal: 10 },
  connectorLine: { width: 2, height: 36, backgroundColor: '#FF8C00', opacity: 0.6, borderRadius: 999 },
  nightsBubble: {
    marginTop: 6,
    backgroundColor: '#FF8C00',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
  },
  nightsText: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },

  infoRow: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  infoItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  infoIcon: { fontSize: 13 },
  infoText: { fontSize: 12, color: '#6B7280', fontWeight: '500' },

  amenitiesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  amenityChip: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  amenityText: { fontSize: 11, color: '#374151', fontWeight: '500' },
  moreChip: { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' },
  moreText: { fontSize: 11, color: '#2563EB', fontWeight: '700' },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  priceLabel: { fontSize: 11, color: '#9CA3AF', fontWeight: '600', textTransform: 'uppercase' },
  priceValue: { fontSize: 20, fontWeight: '800', color: '#1F4E78', marginTop: 2 },
  priceRight: {},
  pricePerNight: { fontSize: 12, color: '#9CA3AF', fontWeight: '500' },

  refundBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#F0FDF4',
    borderLeftWidth: 3,
    borderLeftColor: '#22C55E',
    borderRadius: 10,
    padding: 12,
  },
  refundIcon: { fontSize: 18 },
  refundTitle: { fontSize: 13, fontWeight: '700', color: '#15803D' },
  refundAmount: { fontSize: 12, color: '#4ADE80', fontWeight: '600', marginTop: 2 },

  reviewDisplay: {
    backgroundColor: '#FFFBEB',
    borderRadius: 10,
    padding: 12,
    gap: 6,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  reviewStars: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  reviewStar: { fontSize: 16, color: '#D1D5DB' },
  reviewStarFilled: { color: '#F59E0B' },
  reviewRatingNum: { marginLeft: 4, fontSize: 13, fontWeight: '700', color: '#92400E' },
  reviewText: { fontSize: 13, color: '#78350F', fontStyle: 'italic', lineHeight: 20 },

  requestBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    backgroundColor: '#FEF3C7',
    borderLeftWidth: 3,
    borderLeftColor: '#F59E0B',
    borderRadius: 10,
    padding: 10,
  },
  requestIcon: { fontSize: 14 },
  requestText: { flex: 1, fontSize: 12, color: '#92400E', fontWeight: '500' },

  actionsRow: { flexDirection: 'row', gap: 8 },
  cancelBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
  },
  cancelBtnText: { fontSize: 13, fontWeight: '700', color: '#DC2626' },
  reviewBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: radius.md,
    backgroundColor: '#1F4E78',
    alignItems: 'center',
  },
  reviewBtnAlt: { backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB' },
  reviewBtnText: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  reviewBtnTextAlt: { color: '#374151' },

  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)' },
  reviewSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: spacing.lg,
    gap: 12,
    paddingBottom: 40,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#D1D5DB',
    borderRadius: 999,
    alignSelf: 'center',
    marginBottom: 4,
  },
  reviewTitle: { fontSize: 20, fontWeight: '800', color: '#111827', textAlign: 'center' },
  reviewRoom: { fontSize: 14, color: '#6B7280', textAlign: 'center', fontWeight: '500' },
  starPicker: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  starBtn: { padding: 4 },
  starPick: { fontSize: 36, color: '#D1D5DB' },
  starPickFilled: { color: '#F59E0B' },
  reviewInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: radius.md,
    padding: 12,
    fontSize: 15,
    color: '#111827',
    minHeight: 100,
    backgroundColor: '#F9FAFB',
  },
  charCount: { fontSize: 12, color: '#9CA3AF', textAlign: 'right' },
  submitBtn: {
    backgroundColor: '#1F4E78',
    paddingVertical: 14,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  submitBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
