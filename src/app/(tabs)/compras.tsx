import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Lista de Compras (Hito 1: esqueleto base).
 * En el Hito 2 permitirá añadir, tachar y eliminar ingredientes persistidos en AsyncStorage.
 */
export default function ComprasScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Lista de Compras</Text>
        <Text style={styles.subtitulo}>
          Ingredientes para tu próxima compra en el supermercado
        </Text>

        <View style={styles.placeholder}>
          <Ionicons name="cart-outline" size={44} color={Colors.Terracota} />
          <Text style={styles.placeholderText}>
            Lista de compras CRUD con tachado disponible en el Hito 2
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
