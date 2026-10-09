import { Redirect } from 'expo-router';
import { ActivityIndicator, StyleSheet } from 'react-native';
import ScreenContainer from '../src/components/common/ScreenContainer';
import AppText from '../src/components/common/AppText';
import { colors, spacing } from '../src/theme';
import { useAuth } from '../src/hooks/useAuth';

export default function IndexScreen() {
  const { session, role, loading } = useAuth();

  if (loading) {
    return (
      <ScreenContainer style={styles.loadingState}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText variant="small">Verificando sesión...</AppText>
      </ScreenContainer>
    );
  }

  if (!session) {
    return <Redirect href="/(auth)/login" />;
  }

  if (role === 'admin') {
    return <Redirect href="/(admin)/dashboard" />;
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
