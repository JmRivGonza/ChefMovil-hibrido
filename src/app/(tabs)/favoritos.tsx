import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Favoritos (Hito 1: esqueleto base).
 * En el Hito 2 mostrará las recetas marcadas como favoritas desde AsyncStorage.
 */
export default function FavoritosScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Mis Favoritos</Text>
        <Text style={styles.subtitulo}>Tus recetas guardadas con corazón</Text>

        <View style={styles.placeholder}>
          <Ionicons name="heart-outline" size={44} color={Colors.Terracota} />
          <Text style={styles.placeholderText}>
            Listado reactivo de favoritos disponible en el Hito 2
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
