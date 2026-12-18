import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Detalle de Receta con parámetro dinámico [id].
 * Equivalente a DetalleRecetaScreen.kt recibiendo recetaId desde NavBackStackEntry.
 */
export default function DetalleRecetaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const recetaId = id ?? '1';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={Colors.TextoPrincipal} />
          <Text style={styles.backText}>Volver</Text>
        </Pressable>

        <View style={styles.card}>
          <Text style={styles.badge}>PARÁMETRO RECIBIDO</Text>
          <Text style={styles.titulo}>Detalle de Receta #{recetaId}</Text>
          <Text style={styles.desc}>
            Ruta dinámica de Expo Router (/receta/{recetaId}) verificada correctamente.
            En el Hito 2 cargará los datos reales, pestañas Ingredientes / Procedimiento
            y vista dividida (Split View) en tablet.
          </Text>

          <Pressable
            style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}
            onPress={() => router.push({ pathname: '/cocina/[id]', params: { id: recetaId } })}
          >
            <Ionicons name="play" size={18} color={Colors.SuperficieBlanco} />
            <Text style={styles.primaryText}>Iniciar Cocina</Text>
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
    padding: 20,
    gap: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    backgroundColor: Colors.SuperficieBlanco,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.TextoPrincipal,
  },
  card: {
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    gap: 12,
  },
  badge: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: Colors.Terracota,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  desc: {
    fontSize: 14,
    lineHeight: 21,
    color: Colors.TextoSecundario,
  },
  primaryButton: {
    marginTop: 8,
    backgroundColor: Colors.Terracota,
    borderRadius: 26,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryText: {
    color: Colors.SuperficieBlanco,
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
});
