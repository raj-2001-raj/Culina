import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#020617' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#020617' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="camera-setup"
          options={{
            title: 'Camera Setup',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="auto-order"
          options={{
            title: 'Auto-Order',
            presentation: 'modal',
          }}
        />
      </Stack>
    </>
  );
}
