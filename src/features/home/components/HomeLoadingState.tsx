import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import AppText from '../../../components/common/AppText';
import { colors, spacing } from '../../../theme';

export default function HomeLoadingState() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
      <AppText variant="small" style={styles.text}>
        Cargando tu panel...
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 300,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  text: {
    color: colors.textLight,
  },
});