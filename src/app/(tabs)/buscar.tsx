import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RecetaCard } from '@/components/RecetaCard';
import { buscarRecetasOnline } from '@/services/mealDbService';
import { useChef } from '@/state/ChefContext';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Buscar: combina búsqueda instantánea en tu recetario local (AsyncStorage)
 * y descubrimiento de recetas reales online desde la API REST pública TheMealDB.
 */
export default function BuscarScreen() {
  const {
    recetas,
    recetasApi,
    toggleFavorita,
    importarRecetaApi,
    guardarResultadosApi,
  } = useChef();

  const [modo, setModo] = useState<'local' | 'api'>('local');
  const [query, setQuery] = useState('');
  const [cargandoApi, setCargandoApi] = useState(false);

  useEffect(() => {
    if (modo === 'api' && recetasApi.length === 0) {
      ejecutarBusquedaOnline('pasta');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modo]);

  async function ejecutarBusquedaOnline(texto: string) {
    setCargandoApi(true);
    const resultados = await buscarRecetasOnline(texto);
    guardarResultadosApi(resultados);
    setCargandoApi(false);
  }

  const q = query.trim().toLowerCase();
  const localesFiltradas = q
    ? recetas.filter(
        (r) =>
          r.titulo.toLowerCase().includes(q) ||
          r.ingredientes.some((i) => i.nombre.toLowerCase().includes(q))
      )
    : recetas;

  const listaMostrar = modo === 'local' ? localesFiltradas : recetasApi;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <Text style={styles.titulo}>Explorar Recetas</Text>
        <Text style={styles.subtitulo}>
          Busca en tu recetario o descubre platos reales online con TheMealDB
        </Text>

        <View style={styles.tabsPill}>
          <Pressable
            onPress={() => setModo('local')}
            style={[styles.pillItem, modo === 'local' && styles.pillItemActive]}
          >
            <Text style={[styles.pillText, modo === 'local' && styles.pillTextActive]}>
              Mis Recetas ({recetas.length})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setModo('api')}
            style={[styles.pillItem, modo === 'api' && styles.pillItemActive]}
          >
            <Text style={[styles.pillText, modo === 'api' && styles.pillTextActive]}>
              Online (TheMealDB)
            </Text>
          </Pressable>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchBar}>
            <Ionicons name="search" size={20} color={Colors.TextoSecundario} />
            <TextInput
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={() => {
                if (modo === 'api') ejecutarBusquedaOnline(query);
              }}
              placeholder={
                modo === 'local'
                  ? 'Buscar recetas, ingredientes…'
                  : 'Ej: chicken, pasta, beef, salmon…'
              }
              placeholderTextColor={Colors.TextoSecundario}
              returnKeyType="search"
              style={styles.searchInput}
            />
            {query.length > 0 && (
              <Pressable onPress={() => setQuery('')} hitSlop={8}>
                <Ionicons name="close-circle" size={18} color={Colors.TextoSecundario} />
              </Pressable>
            )}
          </View>

          {modo === 'api' && (
            <Pressable
              style={styles.apiSearchButton}
              onPress={() => ejecutarBusquedaOnline(query)}
            >
              <Text style={styles.apiSearchText}>Buscar</Text>
            </Pressable>
          )}
        </View>

        {modo === 'api' && cargandoApi ? (
          <View style={styles.centerBox}>
            <ActivityIndicator size="large" color={Colors.Terracota} />
            <Text style={styles.emptyText}>Consultando recetas en TheMealDB…</Text>
          </View>
        ) : (
          <FlatList
            data={listaMostrar}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
            renderItem={({ item }) => {
              const yaGuardada = recetas.some((r) => r.id === item.id);
              return (
                <View style={styles.itemWrapper}>
                  <RecetaCard
                    receta={item}
                    variant="row"
                    onPress={() =>
                      router.push({ pathname: '/receta/[id]', params: { id: item.id } })
                    }
                    onToggleFavorita={() => toggleFavorita(item.id)}
                  />
                  {modo === 'api' && (
                    <Pressable
                      onPress={() => importarRecetaApi(item)}
                      disabled={yaGuardada}
                      style={[styles.saveApiBtn, yaGuardada && styles.saveApiBtnDone]}
                    >
                      <Ionicons
                        name={yaGuardada ? 'checkmark-circle' : 'bookmark-outline'}
                        size={16}
                        color={yaGuardada ? Colors.VerdeCompletado : Colors.Terracota}
                      />
                      <Text
                        style={[styles.saveApiText, yaGuardada && styles.saveApiTextDone]}
                      >
                        {yaGuardada
                          ? 'Guardada en tu recetario'
                          : 'Guardar en mi recetario local'}
                      </Text>
                    </Pressable>
                  )}
                </View>
              );
            }}
            ListEmptyComponent={
              <View style={styles.centerBox}>
                <Ionicons
                  name="search-outline"
                  size={48}
                  color={Colors.TextoSecundario}
                  style={{ opacity: 0.5 }}
                />
                <Text style={styles.emptyText}>
                  No se encontraron recetas que coincidan con tu búsqueda.
                </Text>
              </View>
            }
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
  },
  tabsPill: {
    flexDirection: 'row',
    backgroundColor: Colors.GrisPildora,
    borderRadius: 24,
    padding: 4,
    marginTop: 14,
  },
  pillItem: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 20,
    alignItems: 'center',
  },
  pillItemActive: {
    backgroundColor: Colors.Terracota,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.TextoSecundario,
  },
  pillTextActive: {
    color: Colors.SuperficieBlanco,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    marginBottom: 14,
  },
  searchBar: {
    flex: 1,
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: Colors.TextoPrincipal,
  },
  apiSearchButton: {
    backgroundColor: Colors.Terracota,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  apiSearchText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
    fontSize: 13,
  },
  listContent: {
    paddingBottom: 30,
  },
  itemWrapper: {
    gap: 4,
  },
  saveApiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.TerracotaFondo,
    paddingVertical: 7,
    borderRadius: 10,
  },
  saveApiBtnDone: {
    backgroundColor: '#E8F5E9',
  },
  saveApiText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  saveApiTextDone: {
    color: Colors.VerdeCompletado,
  },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    gap: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.TextoSecundario,
    fontSize: 14,
  },
});
