import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import AppText from '@/src/components/common/AppText';
import { radius, spacing } from '@/src/theme';
import { Room } from '@/src/types/room';
import { getRoomById } from '@/src/services/roomService';
import { useBookingStore } from '@/src/store/booking.store';

function StarRating({ rating, count }: { rating: number; count: number }) {
  const full = Math.floor(rating);
  return (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((i) => (
        <AppText key={i} style={[styles.star, i <= full && styles.starFilled]}>
          ★
        </AppText>
      ))}
      <AppText style={styles.ratingText}>{rating.toFixed(1)}</AppText>
      <AppText style={styles.reviewCount}>({count} reseñas)</AppText>
    </View>
  );
}

function AmenityItem({ label }: { label: string }) {
  const icons: Record<string, string> = {
    WiFi: '📶', 'WiFi 1Gbps': '📶', TV: '📺', 'TV 55"': '📺', 'TV 65"': '📺',
    'A/C': '❄️', 'A/C multi-zona': '❄️', 'Mini bar': '🍷', 'Bañera': '🛁',
    'Jacuzzi privado': '🛁', 'Piscina privada': '🏊', 'Desayuno incluido': '☕',
    'Vista al mar': '🌊', 'Vista panorámica': '🌅', 'Terraza privada': '🌿',
    'Cocina equipada': '🍳', 'Butler 24h': '🎩', 'Balcón privado': '🌿',
    'Sala reuniones': '💼', Nespresso: '☕', 'Ducha lluvia': '🚿',
    'Escritorio': '💻', 'Caja fuerte': '🔒', Armario: '👔', 'Sala': '🛋️',
    'Chef privado': '👨‍🍳', 'Sala VIP': '✨', 'Decoración especial': '💐',
    '2 TV': '📺', '3 TV 65"': '📺',
  };
  const icon = icons[label] || '✓';

  return (
    <View style={styles.amenityItem}>
      <AppText style={styles.amenityIcon}>{icon}</AppText>
      <AppText style={styles.amenityLabel}>{label}</AppText>
    </View>
  );
}

function Counter({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <View style={styles.counter}>
      <AppText style={styles.counterLabel}>{label}</AppText>
      <View style={styles.counterControls}>
        <Pressable
          style={[styles.counterBtn, value <= min && styles.counterBtnDisabled]}
          onPress={() => value > min && onChange(value - 1)}
        >
          <AppText style={styles.counterBtnText}>−</AppText>
        </Pressable>
        <AppText style={styles.counterValue}>{value}</AppText>
        <Pressable
          style={[styles.counterBtn, value >= max && styles.counterBtnDisabled]}
          onPress={() => value < max && onChange(value + 1)}
        >
          <AppText style={styles.counterBtnText}>+</AppText>
        </Pressable>
      </View>
    </View>
  );
}

export default function RoomDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const room = getRoomById(id ?? '');
  const { draft, setRoom, updateDraft, totalPrice } = useBookingStore();

  const fade = useRef(new Animated.Value(0)).current;
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (room) {
      setRoom(room);
      Animated.timing(fade, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }
  }, [room, fade, setRoom]);

  if (!room) {
    return (
      <SafeAreaView style={styles.notFound}>
        <AppText style={styles.notFoundText}>Habitación no encontrada</AppText>
        <Pressable style={styles.backBtn} onPress={() => router.back()}>
          <AppText style={styles.backBtnText}>← Volver</AppText>
        </Pressable>
      </SafeAreaView>
    );
  }

  function handleReserve() {
    if (!draft.guestName.trim()) {
      Alert.alert('Datos incompletos', 'Por favor ingresa tu nombre completo.');
      return;
    }
    if (!draft.phone.trim()) {
      Alert.alert('Datos incompletos', 'Por favor ingresa tu número de teléfono.');
      return;
    }
    if (!draft.checkIn.trim()) {
      Alert.alert('Datos incompletos', 'Por favor ingresa la fecha de entrada.');
      return;
    }

    Alert.alert(
      '✅ Reserva confirmada',
      `¡Tu reserva en ${room.name} ha sido registrada!\n\nConfirmación: GH-${Math.random().toString(36).slice(2, 8).toUpperCase()}\nTotal: $${totalPrice}`,
      [
        {
          text: 'Ver mis reservas',
          onPress: () => router.push('/(tabs)/stays'),
        },
        { text: 'Seguir explorando', onPress: () => router.push('/(tabs)/explore') },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {/* Back button overlay */}
      <Pressable style={styles.backOverlay} onPress={() => router.back()}>
        <View style={styles.backCircle}>
          <AppText style={styles.backArrow}>←</AppText>
        </View>
      </Pressable>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Animated.ScrollView
          style={[styles.flex, { opacity: fade }]}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Gallery */}
          <View style={styles.gallery}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={(e) => {
                const idx = Math.round(e.nativeEvent.contentOffset.x / e.nativeEvent.layoutMeasurement.width);
                setActiveImage(idx);
              }}
            >
              {room.images.map((img, i) => (
                <View key={i} style={styles.gallerySlide}>
                  <Image source={{ uri: img }} style={styles.galleryImage} resizeMode="cover" />
                  <LinearGradient
                    colors={['rgba(0,0,0,0.2)', 'transparent', 'transparent', 'rgba(0,0,0,0.3)']}
                    style={StyleSheet.absoluteFillObject}
                  />
                </View>
              ))}
            </ScrollView>

            {/* Dots */}
            {room.images.length > 1 && (
              <View style={styles.dots}>
                {room.images.map((_, i) => (
                  <View key={i} style={[styles.dot, i === activeImage && styles.dotActive]} />
                ))}
              </View>
            )}

            {/* Category + Status */}
            <View style={styles.galleryBadges}>
              <View style={styles.categoryBadge}>
                <AppText style={styles.categoryBadgeText}>{room.category}</AppText>
              </View>
              {room.isFeatured && (
                <View style={styles.featuredBadge}>
                  <AppText style={styles.featuredBadgeText}>⭐ Destacado</AppText>
                </View>
              )}
            </View>
          </View>

          {/* Content */}
          <View style={styles.content}>
            {/* Title */}
            <View style={styles.titleBlock}>
              <View style={styles.titleRow}>
                <AppText style={styles.roomName}>{room.name}</AppText>
                <AppText style={styles.roomNumber}>#{room.number}</AppText>
              </View>
              <StarRating rating={room.rating} count={room.reviewCount} />
            </View>

            {/* Quick facts */}
            <View style={styles.factsGrid}>
              <View style={styles.factItem}>
                <AppText style={styles.factIcon}>🛏️</AppText>
                <AppText style={styles.factValue}>{room.beds}</AppText>
                <AppText style={styles.factLabel}>Cama</AppText>
              </View>
              <View style={styles.factItem}>
                <AppText style={styles.factIcon}>📐</AppText>
                <AppText style={styles.factValue}>{room.size} m²</AppText>
                <AppText style={styles.factLabel}>Tamaño</AppText>
              </View>
              <View style={styles.factItem}>
                <AppText style={styles.factIcon}>👥</AppText>
                <AppText style={styles.factValue}>Máx {room.capacity}</AppText>
                <AppText style={styles.factLabel}>Personas</AppText>
              </View>
              <View style={styles.factItem}>
                <AppText style={styles.factIcon}>🏢</AppText>
                <AppText style={styles.factValue}>Piso {room.floor}</AppText>
                <AppText style={styles.factLabel}>Planta</AppText>
              </View>
            </View>

            {/* Description */}
            <View style={styles.section}>
              <AppText style={styles.sectionTitle}>Descripción</AppText>
              <AppText style={styles.description}>{room.description}</AppText>
            </View>

            {/* Amenities */}
            <View style={styles.section}>
              <AppText style={styles.sectionTitle}>Comodidades</AppText>
              <View style={styles.amenitiesGrid}>
                {room.amenities.map((a) => (
                  <AmenityItem key={a} label={a} />
                ))}
              </View>
            </View>

            {/* Price */}
            <View style={styles.priceCard}>
              <View>
                {room.originalPrice != null && (
                  <AppText style={styles.originalPrice}>${room.originalPrice} / noche</AppText>
                )}
                <View style={styles.priceRow}>
                  <AppText style={styles.price}>${room.price}</AppText>
                  <AppText style={styles.perNight}> / noche</AppText>
                </View>
              </View>
              {room.discount != null && room.discount > 0 && (
                <View style={styles.discountBadge}>
                  <AppText style={styles.discountText}>-{room.discount}% OFF</AppText>
                </View>
              )}
            </View>

            {/* ── BOOKING FORM ── */}
            <View style={styles.bookingSection}>
              <AppText style={styles.bookingTitle}>📋 Datos de reserva</AppText>

              {/* Guests & Nights counters */}
              <View style={styles.countersRow}>
                <Counter
                  label="Huéspedes"
                  value={draft.guests}
                  min={1}
                  max={room.capacity}
                  onChange={(n) => updateDraft({ guests: n })}
                />
                <View style={styles.counterDivider} />
                <Counter
                  label="Noches"
                  value={draft.nights}
                  min={1}
                  max={30}
                  onChange={(n) => updateDraft({ nights: n })}
                />
              </View>

              {/* Check-in */}
              <View style={styles.fieldBlock}>
                <AppText style={styles.fieldLabel}>📅 Fecha de entrada</AppText>
                <TextInput
                  style={styles.input}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#9CA3AF"
                  value={draft.checkIn}
                  onChangeText={(t) => updateDraft({ checkIn: t })}
                  keyboardType="numbers-and-punctuation"
                />
              </View>

              {/* Name */}
              <View style={styles.fieldBlock}>
                <AppText style={styles.fieldLabel}>👤 Nombre completo</AppText>
                <TextInput
                  style={styles.input}
                  placeholder="Juan Pérez"
                  placeholderTextColor="#9CA3AF"
                  value={draft.guestName}
                  onChangeText={(t) => updateDraft({ guestName: t })}
                  autoCapitalize="words"
                />
              </View>

              {/* Phone */}
              <View style={styles.fieldBlock}>
                <AppText style={styles.fieldLabel}>📱 Teléfono de contacto</AppText>
                <TextInput
                  style={styles.input}
                  placeholder="+52 55 1234 5678"
                  placeholderTextColor="#9CA3AF"
                  value={draft.phone}
                  onChangeText={(t) => updateDraft({ phone: t })}
                  keyboardType="phone-pad"
                />
              </View>

              {/* Special requests */}
              <View style={styles.fieldBlock}>
                <AppText style={styles.fieldLabel}>💬 Peticiones especiales (opcional)</AppText>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Ej: piso alto, cuna, llegada tarde..."
                  placeholderTextColor="#9CA3AF"
                  value={draft.specialRequests}
                  onChangeText={(t) => updateDraft({ specialRequests: t })}
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                />
              </View>

              {/* Total */}
              <View style={styles.totalCard}>
                <View style={styles.totalRow}>
                  <AppText style={styles.totalLabel}>
                    ${room.price} × {draft.nights} noche{draft.nights !== 1 ? 's' : ''}
                  </AppText>
                  <AppText style={styles.totalLabel}>${totalPrice}</AppText>
                </View>
                <View style={styles.totalDivider} />
                <View style={styles.totalRow}>
                  <AppText style={styles.totalFinalLabel}>Total a pagar</AppText>
                  <AppText style={styles.totalFinalAmount}>${totalPrice}</AppText>
                </View>
              </View>

              {/* Reserve CTA */}
              <Pressable style={styles.reserveBtn} onPress={handleReserve}>
                <AppText style={styles.reserveBtnText}>Reservar ahora 🏨</AppText>
              </Pressable>

              <AppText style={styles.disclaimer}>
                Sin cargo hasta confirmar. Cancela gratis 24h antes del check-in.
              </AppText>
            </View>
          </View>
        </Animated.ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const GALLERY_HEIGHT = 280;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { paddingBottom: 48 },

  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  notFoundText: { fontSize: 18, fontWeight: '700', color: '#374151' },
  backBtn: {
    backgroundColor: '#1F4E78', paddingVertical: 12, paddingHorizontal: 24,
    borderRadius: radius.md,
  },
  backBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },

  backOverlay: { position: 'absolute', top: 56, left: 16, zIndex: 10 },
  backCircle: {
    width: 40, height: 40, borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15, shadowRadius: 4, elevation: 3,
  },
  backArrow: { fontSize: 18, fontWeight: '700', color: '#1F2937' },

  gallery: { height: GALLERY_HEIGHT, position: 'relative' },
  gallerySlide: { width: '100%', height: GALLERY_HEIGHT },
  galleryImage: { width: '100%', height: '100%' },
  dots: {
    position: 'absolute', bottom: 12, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'center', gap: 6,
  },
  dot: {
    width: 6, height: 6, borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: { backgroundColor: '#FFFFFF', width: 18 },
  galleryBadges: {
    position: 'absolute', bottom: 12, left: 12,
    flexDirection: 'row', gap: 8,
  },
  categoryBadge: {
    backgroundColor: 'rgba(31,78,120,0.85)',
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 999,
  },
  categoryBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  featuredBadge: {
    backgroundColor: 'rgba(255,140,0,0.9)',
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999,
  },
  featuredBadgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },

  content: { padding: spacing.md, gap: spacing.lg },

  titleBlock: { gap: 8 },
  titleRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', gap: 8,
  },
  roomName: { flex: 1, fontSize: 22, fontWeight: '800', color: '#111827' },
  roomNumber: { fontSize: 13, fontWeight: '600', color: '#9CA3AF' },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  star: { fontSize: 14, color: '#D1D5DB' },
  starFilled: { color: '#FF8C00' },
  ratingText: { marginLeft: 4, fontSize: 14, fontWeight: '700', color: '#374151' },
  reviewCount: { fontSize: 13, color: '#9CA3AF', fontWeight: '500' },

  factsGrid: {
    flexDirection: 'row', backgroundColor: '#F9FAFB',
    borderRadius: radius.lg, borderWidth: 1, borderColor: '#E5E7EB',
    padding: 16,
  },
  factItem: { flex: 1, alignItems: 'center', gap: 4 },
  factIcon: { fontSize: 20 },
  factValue: { fontSize: 13, fontWeight: '800', color: '#111827', textAlign: 'center' },
  factLabel: { fontSize: 11, color: '#9CA3AF', fontWeight: '500' },

  section: { gap: 10 },
  sectionTitle: {
    fontSize: 14, fontWeight: '800', color: '#374151',
    textTransform: 'uppercase', letterSpacing: 0.5,
  },
  description: { fontSize: 15, color: '#4B5563', lineHeight: 24 },

  amenitiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  amenityItem: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#F9FAFB', borderWidth: 1, borderColor: '#E5E7EB',
    paddingHorizontal: 10, paddingVertical: 7, borderRadius: radius.sm,
    width: '46%',
  },
  amenityIcon: { fontSize: 16 },
  amenityLabel: { fontSize: 12, color: '#374151', fontWeight: '600', flex: 1 },

  priceCard: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE',
    borderRadius: radius.lg, padding: 16,
  },
  originalPrice: { fontSize: 13, color: '#93C5FD', textDecorationLine: 'line-through' },
  priceRow: { flexDirection: 'row', alignItems: 'baseline' },
  price: { fontSize: 28, fontWeight: '800', color: '#1F4E78' },
  perNight: { fontSize: 14, color: '#3B82F6', fontWeight: '500' },
  discountBadge: {
    backgroundColor: '#DC2626', paddingHorizontal: 12, paddingVertical: 6,
    borderRadius: 999,
  },
  discountText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },

  bookingSection: {
    backgroundColor: '#F9FAFB', borderRadius: radius.xl,
    borderWidth: 1, borderColor: '#E5E7EB', padding: spacing.md, gap: 16,
  },
  bookingTitle: { fontSize: 18, fontWeight: '800', color: '#111827' },

  countersRow: {
    flexDirection: 'row', backgroundColor: '#FFFFFF',
    borderRadius: radius.lg, borderWidth: 1, borderColor: '#E5E7EB', overflow: 'hidden',
  },
  counter: { flex: 1, padding: 14, gap: 8 },
  counterDivider: { width: 1, backgroundColor: '#E5E7EB' },
  counterLabel: { fontSize: 12, fontWeight: '700', color: '#6B7280', textTransform: 'uppercase' },
  counterControls: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  counterBtn: {
    width: 32, height: 32, borderRadius: 999,
    backgroundColor: '#1F4E78', alignItems: 'center', justifyContent: 'center',
  },
  counterBtnDisabled: { backgroundColor: '#E5E7EB' },
  counterBtnText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', lineHeight: 20 },
  counterValue: { fontSize: 20, fontWeight: '800', color: '#111827', minWidth: 24, textAlign: 'center' },

  fieldBlock: { gap: 6 },
  fieldLabel: { fontSize: 13, fontWeight: '700', color: '#374151' },
  input: {
    backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB',
    borderRadius: radius.md, paddingVertical: 12, paddingHorizontal: 14,
    fontSize: 15, color: '#111827',
  },
  textArea: { minHeight: 80, paddingTop: 12 },

  totalCard: {
    backgroundColor: '#FFFFFF', borderRadius: radius.lg,
    borderWidth: 1, borderColor: '#E5E7EB', padding: 16, gap: 10,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  totalDivider: { height: 1, backgroundColor: '#F3F4F6' },
  totalFinalLabel: { fontSize: 16, fontWeight: '800', color: '#111827' },
  totalFinalAmount: { fontSize: 20, fontWeight: '800', color: '#1F4E78' },

  reserveBtn: {
    backgroundColor: '#1F4E78', paddingVertical: 16,
    borderRadius: radius.lg, alignItems: 'center',
  },
  reserveBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  disclaimer: { fontSize: 12, color: '#9CA3AF', textAlign: 'center', lineHeight: 18 },
});
