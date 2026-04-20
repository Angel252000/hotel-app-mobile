import { Redirect, router } from 'expo-router';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import ScreenContainer from '../src/components/common/ScreenContainer';
import AppText from '../src/components/common/AppText';
import AppButton from '../src/components/common/AppButton';
import { colors, spacing } from '../src/theme';
import { useAuth } from '../src/hooks/useAuth';

export default function IndexScreen() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <ScreenContainer style={styles.loadingState}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText variant="small">Checking your session...</AppText>
      </ScreenContainer>
    );
  }

  return <Redirect href="/(tabs)/home" />;
}

const styles = StyleSheet.create({
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: '#F4F7FB',
  },
});
