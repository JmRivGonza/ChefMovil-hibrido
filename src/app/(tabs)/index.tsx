import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/theme/colors';

/**
 * Pantalla de Inicio (Hito 1: cabecera UT1 + pruebas de navegación tipada).
 * En el Hito 2 conectará con el estado global (Context + AsyncStorage) para
 * mostrar el carrusel de recetas reales, búsqueda y alta de recetas.
 */
export default function InicioScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.titulo}>Cocina Fácil</Text>
            <Text style={styles.subtitulo}>¿Qué cocinamos hoy delicioso?</Text>
          </View>
          <View style={styles.avatar}>
            <Ionicons name="person" size={22} color={Colors.Terracota} />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTag}>HITO 1 · NAVEGACIÓN BASE</Text>
          <Text style={styles.cardTitle}>Estructura Expo Router operativa</Text>
          <Text style={styles.cardDesc}>
            Prueba el paso de parámetros entre pantallas (equivalente a Screen.DetalleReceta)
            o cambia de pestaña usando el menú inferior.
          </Text>

          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.buttonPressed]}
            onPress={() => router.push({ pathname: '/receta/[id]', params: { id: '1' } })}
          >
            <Ionicons name="restaurant-outline" size={18} color={Colors.SuperficieBlanco} />
            <Text style={styles.primaryButtonText}>Ver detalle de Bife de Res (id=1)</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.buttonPressed]}
            onPress={() => router.push('/(tabs)/compras')}
          >
            <Ionicons name="cart-outline" size={18} color={Colors.Terracota} />
            <Text style={styles.secondaryButtonText}>Ir a Lista de Compras</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.FondoCrema,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  subtitulo: {
    fontSize: 14,
    color: Colors.TextoSecundario,
    marginTop: 2,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.TerracotaFondo,
    borderWidth: 2,
    borderColor: Colors.Terracota,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    gap: 12,
  },
  cardTag: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.Terracota,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.TextoSecundario,
  },
  primaryButton: {
    marginTop: 8,
    backgroundColor: Colors.Terracota,
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryButtonText: {
    color: Colors.SuperficieBlanco,
    fontSize: 15,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: Colors.TerracotaFondo,
    borderRadius: 24,
    paddingVertical: 12,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  secondaryButtonText: {
    color: Colors.Terracota,
    fontSize: 15,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
