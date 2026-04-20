import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import AppText from '@/src/components/common/AppText';
import { spacing } from '@/src/theme';

export type StatTrend = 'up' | 'down' | 'neutral';

export interface StatItem {
  label: string;
  value: string | number;
  icon: string;
  color?: string;
  trend?: StatTrend;
}

interface HomeStatsProps {
  stats: StatItem[];
}

function getTrendSymbol(trend?: StatTrend) {
  if (trend === 'up') return '↗';
  if (trend === 'down') return '↘';
  if (trend === 'neutral') return '→';
  return null;
}

function getTrendStyle(trend?: StatTrend) {
  if (trend === 'up') return styles.trendUp;
  if (trend === 'down') return styles.trendDown;
  return styles.trendNeutral;
}

function StatCard({
  stat,
  index,
}: {
  stat: StatItem;
  index: number;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateAnim = useRef(new Animated.Value(14)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 450,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.timing(translateAnim, {
        toValue: 0,
        duration: 450,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, translateAnim, index]);

  const accentColor = stat.color || '#FF8C00';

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
      <View
        style={[
          styles.iconWrapper,
          {
            borderColor: accentColor,
            backgroundColor: `${accentColor}1A`,
          },
        ]}
      >
        <AppText style={styles.icon}>{stat.icon}</AppText>
      </View>

      <View style={styles.content}>
        <AppText style={styles.label}>{stat.label}</AppText>

        <View style={styles.valueRow}>
          <AppText style={styles.value}>{stat.value}</AppText>

          {stat.trend ? (
            <AppText style={[styles.trend, getTrendStyle(stat.trend)]}>
              {getTrendSymbol(stat.trend)}
            </AppText>
          ) : null}
        </View>
      </View>
    </Animated.View>
  );
}

export default function HomeStats({ stats }: HomeStatsProps) {
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {stats.map((stat, index) => (
          <View key={`${stat.label}-${index}`} style={styles.gridItem}>
            <StatCard stat={stat} index={index} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.lg ?? 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    minHeight: 92,
  },
  iconWrapper: {
    width: 46,
    height: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  icon: {
    fontSize: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  value: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1F2937',
  },
  trend: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '700',
  },
  trendUp: {
    color: '#10B981',
  },
  trendDown: {
    color: '#EF4444',
  },
  trendNeutral: {
    color: '#9CA3AF',
  },
});