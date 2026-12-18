import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Buscar (Hito 1: esqueleto base).
 * En el Hito 2 filtrará recetas locales y consultará la API REST pública TheMealDB.
 */
export default function BuscarScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Explorar Recetas</Text>
        <Text style={styles.subtitulo}>
          Busca en tu recetario local o descubre platos online con TheMealDB
        </Text>

        <View style={styles.placeholder}>
          <Ionicons name="search-outline" size={44} color={Colors.Terracota} />
          <Text style={styles.placeholderText}>
            Buscador local + API REST TheMealDB disponible en el Hito 2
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
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  subtitulo: {
    fontSize: 14,
    color: Colors.TextoSecundario,
    marginTop: 4,
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 24,
  },
  placeholderText: {
    textAlign: 'center',
    fontSize: 15,
    color: Colors.TextoSecundario,
  },
});
