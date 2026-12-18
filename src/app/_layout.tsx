import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '@/theme/colors';

/**
 * Navegador raíz de la aplicación (equivalente a AppNavHost.kt en Jetpack Compose).
 * Gestiona las pantallas principales con BottomBar ((tabs)) y las pantallas
 * de detalle/cocina en pantalla completa con paso de parámetros por URL.
 */
export default function RootLayout() {
  return (
    <>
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
    </>
  );
}
