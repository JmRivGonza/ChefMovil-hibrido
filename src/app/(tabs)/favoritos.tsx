import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RecetaCard } from '@/components/RecetaCard';
import { useChef } from '@/state/ChefContext';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Mis Favoritos: filtra de forma reactiva las recetas con esFavorita = true.
 * Equivalente a FavoritosScreen.kt (UT2).
 */
export default function FavoritosScreen() {
  const { recetas, toggleFavorita } = useChef();
  const favoritas = recetas.filter((r) => r.esFavorita);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Mis Favoritos</Text>
        <Text style={styles.subtitulo}>{favoritas.length} recetas guardadas</Text>

        {favoritas.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons
              name="heart-outline"
              size={52}
              color={Colors.TextoSecundario}
              style={{ opacity: 0.45 }}
            />
            <Text style={styles.emptyTitle}>No tienes recetas favoritas aún.</Text>
            <Text style={styles.emptySub}>
              Toca el corazón en cualquier receta para guardarla aquí.
            </Text>
          </View>
        ) : (
          <FlatList
            data={favoritas}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            renderItem={({ item }) => (
              <RecetaCard
                receta={item}
                variant="row"
                onPress={() =>
                  router.push({ pathname: '/receta/[id]', params: { id: item.id } })
                }
                onToggleFavorita={() => toggleFavorita(item.id)}
              />
            )}
          />
        )}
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
    fontSize: 13,
    color: Colors.TextoSecundario,
    marginTop: 2,
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 30,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
    marginTop: 6,
  },
  emptySub: {
    fontSize: 13,
    color: Colors.TextoSecundario,
    textAlign: 'center',
  },
});
