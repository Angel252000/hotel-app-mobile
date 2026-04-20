import React, { useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import AppText from '@/src/components/common/AppText';
import { ReservationStatus } from '@/src/types/reservation';
import { spacing } from '@/src/theme';

export type TabId = ReservationStatus | 'all';

interface Tab {
  id: TabId;
  label: string;
  icon: string;
  count: number;
}

interface ReservationTabsProps {
  active: TabId;
  counts: Record<ReservationStatus, number>;
  onChange: (tab: TabId) => void;
}

const TAB_COLORS: Record<TabId, string> = {
  all: '#1F4E78',
  active: '#2563EB',
  upcoming: '#D97706',
  completed: '#15803D',
  cancelled: '#DC2626',
};

export default function ReservationTabs({ active, counts, onChange }: ReservationTabsProps) {
  const total = counts.active + counts.upcoming + counts.completed + counts.cancelled;
  const tabs: Tab[] = [
    { id: 'all', label: 'Todas', icon: '📋', count: total },
    { id: 'active', label: 'En progreso', icon: '⏳', count: counts.active },
    { id: 'upcoming', label: 'Próximas', icon: '📅', count: counts.upcoming },
    { id: 'completed', label: 'Completadas', icon: '✅', count: counts.completed },
    { id: 'cancelled', label: 'Canceladas', icon: '✕', count: counts.cancelled },
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {tabs.map((tab) => (
        <TabButton
          key={tab.id}
          tab={tab}
          isActive={active === tab.id}
          color={TAB_COLORS[tab.id]}
          onPress={() => onChange(tab.id)}
        />
      ))}
    </ScrollView>
  );
}

function TabButton({
  tab,
  isActive,
  color,
  onPress,
}: {
  tab: Tab;
  isActive: boolean;
  color: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={() =>
          Animated.spring(scale, { toValue: 0.95, useNativeDriver: true, speed: 25 }).start()
        }
        onPressOut={() =>
          Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 25 }).start()
        }
        style={[
          styles.tab,
          isActive && { backgroundColor: color, borderColor: color },
        ]}
      >
        <AppText style={styles.tabIcon}>{tab.icon}</AppText>
        <AppText style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
          {tab.label}
        </AppText>
        {tab.count > 0 && (
          <View style={[styles.badge, isActive ? styles.badgeActive : styles.badgeInactive]}>
            <AppText style={[styles.badgeText, isActive ? styles.badgeTextActive : styles.badgeTextInactive]}>
              {tab.count}
            </AppText>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: 8,
    paddingBottom: 2,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
  },
  tabIcon: { fontSize: 13 },
  tabLabel: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  tabLabelActive: { color: '#FFFFFF' },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeActive: { backgroundColor: 'rgba(255,255,255,0.25)' },
  badgeInactive: { backgroundColor: '#F3F4F6' },
  badgeText: { fontSize: 11, fontWeight: '800' },
  badgeTextActive: { color: '#FFFFFF' },
  badgeTextInactive: { color: '#6B7280' },
});
