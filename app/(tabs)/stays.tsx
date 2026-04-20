import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  StyleSheet,
  View,
} from 'react-native';
import { router } from 'expo-router';

import ScreenContainer from '@/src/components/common/ScreenContainer';
import AppText from '@/src/components/common/AppText';
import { ReservationCard, ReservationTabs, TabId } from '@/src/features/reservations';
import { spacing, radius } from '@/src/theme';
import { Reservation, ReservationStatus } from '@/src/types/reservation';
import {
  filterByStatus,
  getStats,
  subscribe,
} from '@/src/services/reservationService';

// ── Stats Card ───────────────────────────────────────────────────────────────

interface StatCardData {
  icon: string;
  value: string;
  label: string;
  bg: string;
  textColor: string;
}

function StatCard({ icon, value, label, bg, textColor }: StatCardData) {
  const scale = useRef(new Animated.Value(0.88)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 14, bounciness: 6 }),
      Animated.timing(opacity, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [scale, opacity]);

  return (
    <Animated.View
      style={[
        styles.statCard,
        { backgroundColor: bg, transform: [{ scale }], opacity },
      ]}
    >
      <AppText style={styles.statIcon}>{icon}</AppText>
      <AppText style={[styles.statValue, { color: textColor }]}>{value}</AppText>
      <AppText style={styles.statLabel}>{label}</AppText>
    </Animated.View>
  );
}

// ── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ tab }: { tab: TabId }) {
  const copy: Record<TabId, { icon: string; title: string; desc: string; cta?: string }> = {
    all: {
      icon: '🏨',
      title: 'Sin reservas aún',
      desc: 'Explora nuestras habitaciones y haz tu primera reserva.',
      cta: 'Explorar habitaciones',
    },
    active: {
      icon: '⏳',
      title: 'No estás hospedado ahora',
      desc: 'Aquí aparecerán tus reservas activas durante tu estadía.',
    },
    upcoming: {
      icon: '📅',
      title: 'No tienes reservas próximas',
      desc: 'Reserva ahora y aparecerá aquí.',
      cta: 'Reservar habitación',
    },
    completed: {
      icon: '✅',
      title: 'Sin estadías completadas',
      desc: 'Tu historial de viajes aparecerá aquí después de cada estadía.',
    },
    cancelled: {
      icon: '✕',
      title: 'Sin cancelaciones',
      desc: '¡Genial! No has cancelado ninguna reserva.',
    },
  };

  const { icon, title, desc, cta } = copy[tab];

  return (
    <View style={styles.emptyState}>
      <AppText style={styles.emptyIcon}>{icon}</AppText>
      <AppText style={styles.emptyTitle}>{title}</AppText>
      <AppText style={styles.emptyDesc}>{desc}</AppText>
      {cta && (
        <Animated.View>
          <AppText
            style={styles.emptyBtn}
            onPress={() => router.push('/(tabs)/explore')}
          >
            {cta} →
          </AppText>
        </Animated.View>
      )}
    </View>
  );
}

// ── Main Screen ──────────────────────────────────────────────────────────────

export default function StaysScreen() {
  const [activeTab, setActiveTab] = useState<TabId>('all');
  const [tick, setTick] = useState(0);
  const headerFade = useRef(new Animated.Value(0)).current;
  const headerSlide = useRef(new Animated.Value(-10)).current;

  useEffect(() =>{ 
    Animated.parallel([
      Animated.timing(headerFade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(headerSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();

    const unsub = subscribe(() => setTick((n) => n + 1));
    return () => { unsub(); };
  }, [headerFade, headerSlide]);

  const stats = useMemo(() => getStats(), [tick]);

  const filtered: Reservation[] = useMemo(
    () => (activeTab === 'all' ? filterByStatus('all') : filterByStatus(activeTab as ReservationStatus)),
    [activeTab, tick]
  );

  const counts: Record<ReservationStatus, number> = useMemo(
    () => ({
      active: stats.active,
      upcoming: stats.upcoming,
      completed: stats.completed,
      cancelled: stats.cancelled,
    }),
    [stats]
  );

  const handleUpdated = useCallback(() => setTick((n) => n + 1), []);

  const statCards: StatCardData[] = [
    { icon: '⏳', value: String(stats.active), label: 'Activas', bg: '#DBEAFE', textColor: '#1D4ED8' },
    { icon: '📅', value: String(stats.upcoming), label: 'Próximas', bg: '#FEF3C7', textColor: '#B45309' },
    { icon: '✅', value: String(stats.completed), label: 'Completadas', bg: '#DCFCE7', textColor: '#15803D' },
    { icon: '💰', value: `$${stats.totalSpent.toLocaleString()}`, label: 'Total invertido', bg: '#F3E8FF', textColor: '#7C3AED' },
  ];

  return (
    <ScreenContainer style={styles.screen}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            {/* Header */}
            <Animated.View
              style={[
                styles.header,
                { opacity: headerFade, transform: [{ translateY: headerSlide }] },
              ]}
            >
              <View>
                <AppText style={styles.headerTitle}>Mis Reservas</AppText>
                <AppText style={styles.headerSub}>Tu historial de estadías</AppText>
              </View>
              <View style={styles.headerBadge}>
                <AppText style={styles.headerBadgeText}>
                  🌙 {stats.totalNights} noches
                </AppText>
              </View>
            </Animated.View>

            {/* Stats grid */}
            <View style={styles.statsGrid}>
              {statCards.map((s) => (
                <StatCard key={s.label} {...s} />
              ))}
            </View>

            {/* Avg price */}
            {stats.totalNights > 0 && (
              <View style={styles.avgRow}>
                <AppText style={styles.avgText}>
                  💡 Promedio por noche:{' '}
                  <AppText style={styles.avgValue}>${stats.avgPricePerNight}</AppText>
                </AppText>
              </View>
            )}

            {/* Tabs */}
            <View style={styles.tabsWrapper}>
              <ReservationTabs
                active={activeTab}
                counts={counts}
                onChange={setActiveTab}
              />
            </View>

            {/* Section title */}
            <View style={styles.sectionHeader}>
              <AppText style={styles.sectionTitle}>
                {filtered.length} reserva{filtered.length !== 1 ? 's' : ''}
              </AppText>
            </View>
          </>
        }
        renderItem={({ item, index }) => (
          <ReservationCard
            reservation={item}
            index={index}
            onUpdated={handleUpdated}
          />
        )}
        ListEmptyComponent={<EmptyState tab={activeTab} />}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 0 },
  listContent: { paddingBottom: 48 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#111827' },
  headerSub: { fontSize: 14, color: '#6B7280', fontWeight: '500', marginTop: 2 },
  headerBadge: {
    backgroundColor: '#F3E8FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  headerBadgeText: { fontSize: 12, fontWeight: '700', color: '#7C3AED' },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    gap: 10,
    marginBottom: 4,
  },
  statCard: {
    width: '47%',
    borderRadius: radius.lg,
    padding: 14,
    gap: 4,
  },
  statIcon: { fontSize: 22 },
  statValue: { fontSize: 22, fontWeight: '800', marginTop: 2 },
  statLabel: { fontSize: 12, color: '#6B7280', fontWeight: '600' },

  avgRow: {
    marginHorizontal: spacing.md,
    backgroundColor: '#F8FAFF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
    borderRadius: radius.md,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 4,
    marginBottom: spacing.md,
  },
  avgText: { fontSize: 13, color: '#374151' },
  avgValue: { fontSize: 14, fontWeight: '800', color: '#1F4E78' },

  tabsWrapper: { marginBottom: spacing.sm },

  sectionHeader: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: 0.5 },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 52,
    paddingHorizontal: 28,
    gap: 12,
  },
  emptyIcon: { fontSize: 52, marginBottom: 4 },
  emptyTitle: { fontSize: 20, fontWeight: '800', color: '#1F2937', textAlign: 'center' },
  emptyDesc: { fontSize: 14, color: '#6B7280', textAlign: 'center', lineHeight: 22 },
  emptyBtn: {
    marginTop: 8,
    backgroundColor: '#1F4E78',
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
});