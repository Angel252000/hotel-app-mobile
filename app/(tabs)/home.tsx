import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import ScreenContainer from '../../src/components/common/ScreenContainer';
import AppText from '../../src/components/common/AppText';
import { spacing } from '../../src/theme';

import {
  HomeHeader,
  QuickActionCard,
  ReservationSummaryCard,
  DiningPreviewCard,
  UpcomingReservationsPreview,
  HomeLoadingState,
  mockHomeScreenData,
} from '../../src/features/home';

export default function HomeScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const { user, currentReservation, quickActions, dining, upcomingReservations } =
    mockHomeScreenData;

  if (isLoading) {
    return (
      <ScreenContainer>
        <HomeLoadingState />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader user={user} />

        <ReservationSummaryCard
          reservation={currentReservation} 
          onManagePress={() => router.push('/(tabs)/stays')}
        />

        <View style={styles.section}>
          <AppText variant="subtitle">Accesos rápidos</AppText>

          <View style={styles.grid}>
            {quickActions.map((action) => (
              <View key={action.id} style={styles.gridItem}>
                <QuickActionCard
                  action={action}
                  onPress={() => router.push(action.path as any)}
                />
              </View>
            ))}
          </View>
        </View>

        {dining ? (
          <DiningPreviewCard
            dining={dining}
            onPress={() => router.push('/(tabs)/dining')}
          />
        ) : null}

        {upcomingReservations.length > 0 ? (
          <UpcomingReservationsPreview
            reservations={upcomingReservations.slice(0, 2)}
            onViewAllPress={() => router.push('/(tabs)/stays')}
          />
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    gap: spacing.lg,
    paddingBottom: spacing.xl ?? 32,
  },
  section: {
    gap: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: 6,
    paddingBottom: 12,
  },
});