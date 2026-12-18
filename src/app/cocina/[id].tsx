import { Ionicons } from '@expo/vector-icons';
import { useKeepAwake } from 'expo-keep-awake';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Modo Cocina con parámetro dinámico [id].
 * Utiliza useKeepAwake() de Expo (equivalente a DisposableEffect + keepScreenOn = true
 * en ModoCocinaScreen.kt) para mantener la pantalla encendida mientras el usuario cocina.
 */
export default function ModoCocinaScreen() {
  useKeepAwake();
  const { id } = useLocalSearchParams<{ id: string }>();
  const recetaId = id ?? '1';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <View style={styles.wakeBadge}>
            <Ionicons name="lock-closed-outline" size={14} color={Colors.VerdeCompletado} />
            <Text style={styles.wakeText}>Modo Cocina activo: pantalla encendida</Text>
          </View>

          <Pressable style={styles.exitButton} onPress={() => router.back()}>
            <Text style={styles.exitText}>✕ Salir</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.pasoLabel}>Paso 1 de 6 · Receta #{recetaId}</Text>
          <Text style={styles.instruccion}>
            “Pantalla de Modo Cocina lista con KeepAwake activado. En el Hito 2 mostrará
            todos los pasos reales, barra de progreso y botones Anterior / Siguiente.”
          </Text>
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
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  wakeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  wakeText: {
    fontSize: 12,
    color: Colors.TextoSecundario,
    flexShrink: 1,
  },
  exitButton: {
    backgroundColor: Colors.SuperficieBlanco,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  exitText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  card: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 22,
    padding: 24,
    marginVertical: 24,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    gap: 12,
  },
  pasoLabel: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.Terracota,
    textAlign: 'center',
  },
  instruccion: {
    fontSize: 18,
    lineHeight: 28,
    color: Colors.TextoPrincipal,
    textAlign: 'center',
  },
});
