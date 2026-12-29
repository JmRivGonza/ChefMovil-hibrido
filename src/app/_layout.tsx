import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ChefProvider } from '@/state/ChefContext';
import { Colors } from '@/theme/colors';

/**
 * Navegador raíz de la aplicación (equivalente a AppNavHost.kt en Jetpack Compose).
 * Envuelve todas las rutas con ChefProvider para compartir estado entre pantallas.
 */
export default function RootLayout() {
  return (
    <ChefProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.FondoCrema },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="receta/[id]" />
        <Stack.Screen name="cocina/[id]" />
      </Stack>
    </ChefProvider>
  );
}
