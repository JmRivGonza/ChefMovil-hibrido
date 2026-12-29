import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NuevaRecetaModal } from '@/components/NuevaRecetaModal';
import { PerfilModal } from '@/components/PerfilModal';
import { RecetaCard } from '@/components/RecetaCard';
import { useChef } from '@/state/ChefContext';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Principal (InicioScreen) adaptada a Móvil (carrusel + lista vertical)
 * y Tablet / Web ancha (cuadrícula adaptativa mediante useWindowDimensions).
 */
export default function InicioScreen() {
  const { width } = useWindowDimensions();
  const esTablet = width >= 700;
  const numColumnas = width >= 1100 ? 4 : width >= 860 ? 3 : 2;
  const anchoTarjetaGrid = Math.floor((width - 48 - (numColumnas - 1) * 16) / numColumnas);

  const { recetas, listaCompras, cargando, usandoFirebase, toggleFavorita, agregarReceta } =
    useChef();
  const [busqueda, setBusqueda] = useState('');
  const [mostrarNueva, setMostrarNueva] = useState(false);
  const [mostrarPerfil, setMostrarPerfil] = useState(false);

  const q = busqueda.trim().toLowerCase();
  const recetasFiltradas = q
    ? recetas.filter(
        (r) =>
          r.titulo.toLowerCase().includes(q) ||
          r.nivel.toLowerCase().includes(q) ||
          r.ingredientes.some((i) => i.nombre.toLowerCase().includes(q))
      )
    : recetas;

  const favoritasCount = recetas.filter((r) => r.esFavorita).length;

  function abrirDetalle(id: string) {
    router.push({ pathname: '/receta/[id]', params: { id } });
  }

  const cabeceraComun = (
    <View style={styles.headerWrapper}>
      <View style={styles.topHeader}>
        <View>
          <Text style={styles.titulo}>Cocina Fácil</Text>
          <Text style={styles.subtitulo}>¿Qué cocinamos hoy delicioso?</Text>
        </View>
        <Pressable onPress={() => setMostrarPerfil(true)} style={styles.avatarButton}>
          <Ionicons name="person" size={22} color={Colors.Terracota} />
        </Pressable>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color={Colors.TextoSecundario} />
        <TextInput
          value={busqueda}
          onChangeText={setBusqueda}
          placeholder="Buscar recetas, ingredientes…"
          placeholderTextColor={Colors.TextoSecundario}
          style={styles.searchInput}
        />
        {busqueda.length > 0 && (
          <Pressable onPress={() => setBusqueda('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={Colors.TextoSecundario} />
          </Pressable>
        )}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Recetas Guardadas</Text>
        <Pressable onPress={() => setBusqueda('')}>
          <Text style={styles.seeAllText}>Ver todas</Text>
        </Pressable>
      </View>

      {!esTablet && (
        <>
          <FlatList
            horizontal
            data={recetasFiltradas}
            keyExtractor={(item) => `carrusel-${item.id}`}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselList}
            renderItem={({ item }) => (
              <RecetaCard
                receta={item}
                variant="carousel"
                onPress={() => abrirDetalle(item.id)}
                onToggleFavorita={() => toggleFavorita(item.id)}
              />
            )}
          />

          <View style={styles.shoppingCtaWrapper}>
            <Pressable
              style={({ pressed }) => [styles.shoppingCta, pressed && styles.pressed]}
              onPress={() => router.push('/(tabs)/compras')}
            >
              <Ionicons name="cart" size={20} color={Colors.SuperficieBlanco} />
              <Text style={styles.shoppingCtaText}>Lista de Compras</Text>
            </Pressable>
          </View>

          <Text style={[styles.sectionTitle, styles.exploreTitle]}>Explorar Recetas</Text>
        </>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {cargando ? (
        <View style={styles.loaderCenter}>
          <ActivityIndicator size="large" color={Colors.Terracota} />
        </View>
      ) : esTablet ? (
        <FlatList
          key={`grid-${numColumnas}`}
          data={recetasFiltradas}
          numColumns={numColumnas}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={cabeceraComun}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.tabletContent}
          renderItem={({ item }) => (
            <RecetaCard
              receta={item}
              variant="grid"
              cardWidth={anchoTarjetaGrid}
              onPress={() => abrirDetalle(item.id)}
              onToggleFavorita={() => toggleFavorita(item.id)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay recetas que coincidan con tu búsqueda.</Text>
          }
        />
      ) : (
        <FlatList
          key="list-phone"
          data={recetasFiltradas}
          keyExtractor={(item) => `fila-${item.id}`}
          ListHeaderComponent={cabeceraComun}
          contentContainerStyle={styles.phoneContent}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          renderItem={({ item }) => (
            <View style={styles.rowContainer}>
              <RecetaCard
                receta={item}
                variant="row"
                onPress={() => abrirDetalle(item.id)}
                onToggleFavorita={() => toggleFavorita(item.id)}
              />
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No hay recetas que coincidan con tu búsqueda.</Text>
          }
        />
      )}

      <Pressable
        style={({ pressed }) => [styles.fab, pressed && styles.pressed]}
        onPress={() => setMostrarNueva(true)}
        accessibilityLabel="Añadir Receta"
      >
        <Ionicons name="add" size={28} color={Colors.SuperficieBlanco} />
      </Pressable>

      <NuevaRecetaModal
        visible={mostrarNueva}
        onCerrar={() => setMostrarNueva(false)}
        onGuardar={(datos) => {
          agregarReceta(datos);
          setMostrarNueva(false);
        }}
      />

      <PerfilModal
        visible={mostrarPerfil}
        recetasCount={recetas.length}
        favoritasCount={favoritasCount}
        comprasCount={listaCompras.length}
        usandoFirebase={usandoFirebase}
        onCerrar={() => setMostrarPerfil(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.FondoCrema,
  },
  loaderCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerWrapper: {
    paddingTop: 14,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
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
  avatarButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Colors.TerracotaFondo,
    borderWidth: 2,
    borderColor: Colors.Terracota,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.TextoPrincipal,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.Terracota,
  },
  carouselList: {
    paddingHorizontal: 20,
    gap: 14,
  },
  shoppingCtaWrapper: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 18,
  },
  shoppingCta: {
    backgroundColor: Colors.Terracota,
    borderRadius: 28,
    paddingHorizontal: 28,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  shoppingCtaText: {
    color: Colors.SuperficieBlanco,
    fontSize: 16,
    fontWeight: '700',
  },
  exploreTitle: {
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  phoneContent: {
    paddingBottom: 96,
  },
  tabletContent: {
    paddingBottom: 96,
  },
  gridRow: {
    paddingHorizontal: 24,
    gap: 16,
    marginBottom: 16,
  },
  rowContainer: {
    paddingHorizontal: 20,
  },
  emptyText: {
    textAlign: 'center',
    color: Colors.TextoSecundario,
    marginTop: 32,
    fontSize: 14,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.Terracota,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  pressed: {
    opacity: 0.85,
  },
});
