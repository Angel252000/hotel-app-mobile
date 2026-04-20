import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';
import AppText from '@/src/components/common/AppText';
import { radius, spacing } from '@/src/theme';

interface RoomCategoryChipProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}

export default function RoomCategoryChip({ label, isActive, onPress }: RoomCategoryChipProps) {
  const scale = useRef(new Animated.Value(1)).current;

  function handlePressIn() {
    Animated.spring(scale, { toValue: 0.94, useNativeDriver: true, speed: 25 }).start();
  }

  function handlePressOut() {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 25 }).start();
  }

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[styles.chip, isActive && styles.chipActive]}
      >
        <AppText style={[styles.label, isActive && styles.labelActive]}>
          {label}
        </AppText>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xl,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginRight: spacing.sm,
  },
  chipActive: {
    backgroundColor: '#1F4E78',
    borderColor: '#1F4E78',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  labelActive: {
    color: '#FFFFFF',
  },
});
