import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import AppText from '@/src/components/common/AppText';
import { colors, spacing, radius, typography } from '@/src/theme';

type HomeHeroUser = {
  name: string;
};

interface HomeHeroProps {
  user: HomeHeroUser;
  status?: string;
}

const MESSAGES = {
  morning: [
    'Empieza tu día con comodidad',
    'Tu espacio ideal te espera',
    'Hoy es un gran día para disfrutar',
  ],
  afternoon: [
    'Relájate y disfruta tu estadía',
    'Tu descanso continúa',
    'Haz una pausa con estilo',
  ],
  evening: [
    'Descansa y recarga energía',
    'Tu comodidad te espera',
    'Cierra el día con tranquilidad',
  ],
};

function getTimeGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return '🌅 Buenos días';
  }

  if (hour < 18) {
    return '☀️ Buenas tardes';
  }

  return '🌙 Buenas noches';
}

function getTimeOfDay(): 'morning' | 'afternoon' | 'evening' {
  const hour = new Date().getHours();

  if (hour < 12) return 'morning';
  if (hour < 18) return 'afternoon';
  return 'evening';
}

function getFormattedDate() {
  return new Intl.DateTimeFormat('es-MX', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());
}

export default function HomeHero({
  user,
  status = 'Estadía activa',
}: HomeHeroProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(16)).current;

  const firstName = useMemo(() => {
    return user?.name?.trim()?.split(' ')[0] || 'Invitado';
  }, [user?.name]);

  const message = useMemo(() => {
    const timeOfDay = getTimeOfDay();
    const options = MESSAGES[timeOfDay];
    return options[0];
  }, []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim]);

  return (
    <LinearGradient
      colors={['#1F4E78', '#2E5A87', '#3A6B99']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.wrapper}
    >
      <View style={styles.backgroundLayer}>
        <View style={[styles.blob, styles.blobTop]} />
        <View style={[styles.blob, styles.blobMiddle]} />
        <View style={[styles.blob, styles.blobBottom]} />
      </View>

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: translateAnim }],
          },
        ]}
      >
        <AppText style={styles.greeting}>{getTimeGreeting()}</AppText>

        <AppText style={styles.title}>
          Bienvenido, <AppText style={styles.highlight}>{firstName}</AppText>
        </AppText>

        <AppText style={styles.subtitle}>{message}</AppText>

        <View style={styles.metaRow}>
          <View style={styles.badge}>
            <AppText style={styles.badgeText}>📅 {getFormattedDate()}</AppText>
          </View>

          <View style={styles.badgeSecondary}>
            <AppText style={styles.badgeText}>✨ {status}</AppText>
          </View>
        </View>

        <View style={styles.underline} />
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: radius.xl ?? 24,
    paddingHorizontal: spacing.lg ?? 20,
    paddingVertical: spacing.xl ?? 24,
    minHeight: 220,
    justifyContent: 'center',
    marginBottom: spacing.lg ?? 20,
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  blob: {
    position: 'absolute',
    borderRadius: 999,
    opacity: 0.16,
  },
  blobTop: {
    width: 180,
    height: 180,
    backgroundColor: '#FF8C00',
    top: -40,
    right: -20,
  },
  blobMiddle: {
    width: 130,
    height: 130,
    backgroundColor: '#D4A574',
    bottom: 20,
    left: -20,
  },
  blobBottom: {
    width: 100,
    height: 100,
    backgroundColor: '#FFB347',
    bottom: -20,
    right: 70,
  },
  content: {
    zIndex: 2,
  },
  greeting: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
  },
  highlight: {
    color: '#FFD08A',
    fontSize: 30,
    fontWeight: '900',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
    marginBottom: 18,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  badgeSecondary: {
    backgroundColor: 'rgba(255,140,0,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  underline: {
    width: 64,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#FFB347',
    marginTop: 18,
  },
});