import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import AppText from '@/src/components/common/AppText';
import { radius, spacing } from '@/src/theme';

type QuickAction = {
  id: string;
  label: string;
  icon: string;
  path: string;
  color?: string;
};

interface QuickActionCardProps {
  action: QuickAction;
  onPress?: () => void;
}

export default function QuickActionCard({
  action,
  onPress,
}: QuickActionCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 22,
      bounciness: 4,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 22,
      bounciness: 4,
    }).start();
  };

  const accentColor = action.color || '#1F4E78';

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.card}
      >
        <View
          style={[
            styles.iconContainer,
            {
              backgroundColor: accentColor,
            },
          ]}
        >
          <View style={styles.iconGlow} />
          <AppText style={styles.icon}>{action.icon}</AppText>
        </View>

        <View style={styles.content}>
          <AppText style={styles.label}>{action.label}</AppText>
          <AppText style={styles.description}>Toca para entrar</AppText>
        </View>

        <View style={styles.arrowWrapper}>
          <AppText style={styles.arrow}>→</AppText>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    minHeight: 110,
  },
  card: {
    flex: 1,
    borderRadius: radius.lg ?? 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    position: 'relative',
    overflow: 'hidden',
  },
  iconGlow: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  icon: {
    fontSize: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1F2937',
    lineHeight: 18,
  },
  description: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '600',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  arrowWrapper: {
    marginTop: 12,
    alignItems: 'flex-end',
  },
  arrow: {
    fontSize: 18,
    color: '#9CA3AF',
    fontWeight: '500',
  },
});