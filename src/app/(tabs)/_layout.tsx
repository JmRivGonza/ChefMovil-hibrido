import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { Colors } from '@/theme/colors';

/**
 * Barra de navegación inferior (equivalente al NavigationBar de MainScreen.kt).
 * Cada Tabs.Screen se vincula automáticamente al archivo con el mismo nombre
 * dentro de la carpeta src/app/(tabs)/.
 */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.Terracota,
        tabBarInactiveTintColor: Colors.TextoSecundario,
        tabBarStyle: {
          backgroundColor: Colors.SuperficieBlanco,
          borderTopColor: Colors.BordeSuave,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'home' : 'home-outline'}
              size={22}
              color={focused ? Colors.Terracota : Colors.TextoSecundario}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="buscar"
        options={{
          title: 'Buscar',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'search' : 'search-outline'}
              size={22}
              color={focused ? Colors.Terracota : Colors.TextoSecundario}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favoritos"
        options={{
          title: 'Favoritos',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'heart' : 'heart-outline'}
              size={22}
              color={focused ? Colors.Terracota : Colors.TextoSecundario}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="compras"
        options={{
          title: 'Compras',
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? 'cart' : 'cart-outline'}
              size={22}
              color={focused ? Colors.Terracota : Colors.TextoSecundario}
            />
          ),
        }}
      />
    </Tabs>
  );
}
