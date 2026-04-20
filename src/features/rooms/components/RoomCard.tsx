import React, { useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import AppText from '@/src/components/common/AppText';
import { radius, spacing } from '@/src/theme';
import { Room } from '@/src/types/room';

interface RoomCardProps {
  room: Room;
  onPress: (room: Room) => void;
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  return (
    <View style={styles.stars}>
      {[1, 2, 3, 4, 5].map((i) => (
        <AppText key={i} style={[styles.star, i <= full && styles.starFilled]}>
          ★
        </AppText>
      ))}
      <AppText style={styles.ratingNumber}>{rating.toFixed(1)}</AppText>
    </View>
  );
}

export default function RoomCard({ room, onPress }: RoomCardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  function handlePressIn() {
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 20, bounciness: 4 }).start();
  }

  function handlePressOut() {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20, bounciness: 4 }).start();
  }

  const displayAmenities = room.amenities.slice(0, 3);

  return (
    <Animated.View style={[styles.wrapper, { transform: [{ scale }] }]}>
      <Pressable
        onPress={() => onPress(room)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.card}
      >
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: room.image }}
            style={styles.image}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.55)']}
            style={StyleSheet.absoluteFillObject}
          />

          {/* Top badges */}
          <View style={styles.badgeRow}>
            {room.isFeatured && (
              <View style={styles.featuredBadge}>
                <AppText style={styles.featuredText}>⭐ Destacado</AppText>
              </View>
            )}
            {room.discount != null && room.discount > 0 && (
              <View style={styles.discountBadge}>
                <AppText style={styles.discountText}>-{room.discount}%</AppText>
              </View>
            )}
          </View>

          {/* Floor / category */}
          <View style={styles.imageBottom}>
            <View style={styles.categoryPill}>
              <AppText style={styles.categoryText}>{room.category}</AppText>
            </View>
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.nameRow}>
            <AppText style={styles.roomName} numberOfLines={1}>{room.name}</AppText>
            <AppText style={styles.roomNumber}>#{room.number}</AppText>
          </View>

          <StarRating rating={room.rating} />

          {/* Details row */}
          <View style={styles.detailsRow}>
            <View style={styles.detailItem}>
              <AppText style={styles.detailIcon}>🛏️</AppText>
              <AppText style={styles.detailText}>{room.beds}</AppText>
            </View>
            <View style={styles.detailItem}>
              <AppText style={styles.detailIcon}>📐</AppText>
              <AppText style={styles.detailText}>{room.size} m²</AppText>
            </View>
            <View style={styles.detailItem}>
              <AppText style={styles.detailIcon}>👥</AppText>
              <AppText style={styles.detailText}>Max {room.capacity}</AppText>
            </View>
          </View>

          {/* Amenities */}
          <View style={styles.amenitiesRow}>
            {displayAmenities.map((a) => (
              <View key={a} style={styles.amenityChip}>
                <AppText style={styles.amenityText}>{a}</AppText>
              </View>
            ))}
            {room.amenities.length > 3 && (
              <View style={[styles.amenityChip, styles.moreChip]}>
                <AppText style={styles.moreText}>+{room.amenities.length - 3}</AppText>
              </View>
            )}
          </View>

          {/* Price + CTA */}
          <View style={styles.footer}>
            <View style={styles.priceBlock}>
              {room.originalPrice != null && (
                <AppText style={styles.originalPrice}>${room.originalPrice}</AppText>
              )}
              <View style={styles.priceRow}>
                <AppText style={styles.price}>${room.price}</AppText>
                <AppText style={styles.perNight}> / noche</AppText>
              </View>
            </View>

            <Pressable style={styles.ctaButton} onPress={() => onPress(room)}>
              <AppText style={styles.ctaText}>Ver detalles →</AppText>
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.md,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  imageContainer: {
    height: 200,
    position: 'relative',
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    gap: 8,
  },
  featuredBadge: {
    backgroundColor: 'rgba(255,140,0,0.92)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  featuredText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  discountBadge: {
    backgroundColor: '#DC2626',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  imageBottom: {
    position: 'absolute',
    bottom: 12,
    left: 12,
  },
  categoryPill: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  content: {
    padding: 16,
    gap: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  roomName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  roomNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  stars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  star: {
    fontSize: 13,
    color: '#D1D5DB',
  },
  starFilled: {
    color: '#FF8C00',
  },
  ratingNumber: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: '700',
    color: '#374151',
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailIcon: {
    fontSize: 13,
  },
  detailText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  amenitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  amenityChip: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  amenityText: {
    fontSize: 11,
    color: '#374151',
    fontWeight: '500',
  },
  moreChip: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  moreText: {
    fontSize: 11,
    color: '#2563EB',
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  priceBlock: {
    gap: 2,
  },
  originalPrice: {
    fontSize: 12,
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
    fontWeight: '500',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1F4E78',
  },
  perNight: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  ctaButton: {
    backgroundColor: '#1F4E78',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: radius.md,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
