import { Stack } from 'expo-router';

export default function AdminLayout() {
  return (
    <Stack>
      <Stack.Screen name="dashboard" options={{ title: 'Admin Dashboard' }} />
      <Stack.Screen name="users" options={{ title: 'Users Management' }} />
      <Stack.Screen name="hotel-rooms" options={{ title: 'Hotel Rooms Management' }} />
    </Stack>
  );
}
