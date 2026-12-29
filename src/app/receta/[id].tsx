import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChef } from '@/state/ChefContext';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Detalle de Receta con parámetro dinámico [id] y vista adaptativa:
 * - Móvil (< 720px): diseño vertical con botón fijo inferior "Iniciar Cocina".
 * - Tablet / Web ancha (>= 720px): vista dividida (Split View) fiel al mockup UT1.
 */
export default function DetalleRecetaScreen() {
  const { width } = useWindowDimensions();
  const esTablet = width >= 720;

  const { id } = useLocalSearchParams<{ id: string }>();
  const recetaId = id ?? '1';

  const {
    recetas,
    buscarPorId,
    toggleFavorita,
    eliminarReceta,
    importarRecetaApi,
    anadirVariosACompras,
  } = useChef();

  const receta = buscarPorId(recetaId);
  const [tab, setTab] = useState<'ingredientes' | 'procedimiento'>('ingredientes');
  const [seleccionados, setSeleccionados] = useState<string[]>([]);
  const [avisoCompra, setAvisoCompra] = useState(false);
  const [mostrarEliminar, setMostrarEliminar] = useState(false);

  if (!receta) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyCenter}>
          <Text style={styles.emptyText}>Receta no encontrada</Text>
          <Pressable style={styles.backPill} onPress={() => router.back()}>
            <Text style={styles.backPillText}>Volver</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const esLocal = recetas.some((r) => r.id === receta.id);

  function toggleIngrediente(nombre: string) {
    setSeleccionados((prev) =>
      prev.includes(nombre) ? prev.filter((item) => item !== nombre) : [...prev, nombre]
    );
  }

  function manejarAgregarCompras() {
    if (!receta) return;
    const lista =
      seleccionados.length === 0
        ? receta.ingredientes
        : receta.ingredientes.filter((i) => seleccionados.includes(i.nombre));
    anadirVariosACompras(lista);
    setSeleccionados([]);
    setAvisoCompra(true);
    setTimeout(() => setAvisoCompra(false), 2600);
  }

  const barraSuperior = (
    <View style={styles.topActions}>
      <Pressable style={styles.circleBtn} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={20} color={Colors.TextoPrincipal} />
      </Pressable>

      <View style={styles.rightActions}>
        {esLocal && (
          <Pressable style={styles.circleBtn} onPress={() => setMostrarEliminar(true)}>
            <Ionicons name="trash-outline" size={20} color={Colors.TextoSecundario} />
          </Pressable>
        )}
        <Pressable style={styles.circleBtn} onPress={() => toggleFavorita(receta.id)}>
          <Ionicons
            name={receta.esFavorita ? 'heart' : 'heart-outline'}
            size={20}
            color={receta.esFavorita ? Colors.Terracota : Colors.TextoSecundario}
          />
        </Pressable>
      </View>
    </View>
  );

  const tarjetaResumen = (
    <View style={styles.summaryCard}>
      <View style={styles.summaryCol}>
        <View style={styles.summaryLabelRow}>
          <Ionicons name="time-outline" size={14} color={Colors.Terracota} />
          <Text style={styles.summaryLabel}>TIEMPO</Text>
        </View>
        <Text style={styles.summaryValue}>{receta.tiempoMinutos} min</Text>
      </View>
      <View style={styles.summaryDivider} />
      <View style={styles.summaryCol}>
        <View style={styles.summaryLabelRow}>
          <Ionicons name="people-outline" size={14} color={Colors.Terracota} />
          <Text style={styles.summaryLabel}>PORCIONES</Text>
        </View>
        <Text style={styles.summaryValue}>{receta.porciones} raciones</Text>
      </View>
      <View style={styles.summaryDivider} />
      <View style={styles.summaryCol}>
        <View style={styles.summaryLabelRow}>
          <Ionicons name="ribbon-outline" size={14} color={Colors.Terracota} />
          <Text style={styles.summaryLabel}>NIVEL</Text>
        </View>
        <Text style={styles.summaryValue}>{receta.nivel}</Text>
      </View>
    </View>
  );

  const selectorTabs = (
    <View style={styles.tabsPill}>
      <Pressable
        onPress={() => setTab('ingredientes')}
        style={[styles.pillOption, tab === 'ingredientes' && styles.pillOptionActive]}
      >
        <Text style={[styles.pillText, tab === 'ingredientes' && styles.pillTextActive]}>
          Ingredientes
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setTab('procedimiento')}
        style={[styles.pillOption, tab === 'procedimiento' && styles.pillOptionActive]}
      >
        <Text style={[styles.pillText, tab === 'procedimiento' && styles.pillTextActive]}>
          Procedimiento
        </Text>
      </Pressable>
    </View>
  );

  const contenidoTabs =
    tab === 'ingredientes' ? (
      <View style={styles.tabSection}>
        <View style={styles.ingredientsHeader}>
          <Text style={styles.sectionTitle}>Ingredientes</Text>
          <Pressable onPress={manejarAgregarCompras} style={styles.addShoppingPill}>
            <Ionicons name="cart-outline" size={16} color={Colors.Terracota} />
            <Text style={styles.addShoppingText}>Añadir seleccionados</Text>
          </Pressable>
        </View>

        {receta.ingredientes.map((item, idx) => {
          const checked = seleccionados.includes(item.nombre);
          return (
            <Pressable
              key={`${item.nombre}-${idx}`}
              onPress={() => toggleIngrediente(item.nombre)}
              style={styles.ingredientCard}
            >
              <View style={styles.ingredientLeft}>
                <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                  {checked && (
                    <Ionicons name="checkmark" size={15} color={Colors.SuperficieBlanco} />
                  )}
                </View>
                <Text style={styles.ingredientName}>{item.nombre}</Text>
              </View>
              <Text style={styles.ingredientQty}>{item.cantidad}</Text>
            </Pressable>
          );
        })}
      </View>
    ) : (
      <View style={styles.tabSection}>
        <Text style={styles.sectionTitle}>Procedimiento</Text>
        {receta.pasos.map((paso) => (
          <View key={paso.numero} style={styles.stepCard}>
            <View style={styles.stepBadge}>
              <Text style={styles.stepBadgeText}>{paso.numero}</Text>
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepPhase}>{paso.fase}</Text>
              <Text style={styles.stepText}>{paso.instruccion}</Text>
            </View>
          </View>
        ))}
      </View>
    );

  const botonCocinar = (
    <Pressable
      style={({ pressed }) => [styles.cookButton, pressed && styles.pressed]}
      onPress={() => router.push({ pathname: '/cocina/[id]', params: { id: receta.id } })}
    >
      <Ionicons name="play" size={18} color={Colors.SuperficieBlanco} />
      <Text style={styles.cookButtonText}>Iniciar Cocina</Text>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {esTablet ? (
        <View style={styles.tabletContainer}>
          <View style={styles.tabletLeftCol}>
            {barraSuperior}
            <Image
              source={{ uri: receta.imagenUrl }}
              style={styles.tabletImage}
              resizeMode="cover"
            />
            <Text style={styles.recipeTitle}>{receta.titulo}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={16} color={Colors.AmarilloEstrella} />
              <Text style={styles.ratingBold}>{receta.valoracion.toFixed(1)}</Text>
              <Text style={styles.reviewsText}>({receta.numResenas} reseñas)</Text>
            </View>
            {tarjetaResumen}
            {!esLocal && (
              <Pressable
                onPress={() => importarRecetaApi(receta)}
                style={styles.saveLocalBanner}
              >
                <Ionicons name="bookmark-outline" size={16} color={Colors.Terracota} />
                <Text style={styles.saveLocalText}>Guardar receta de TheMealDB en local</Text>
              </Pressable>
            )}
            <View style={{ flex: 1 }} />
            {botonCocinar}
          </View>

          <View style={styles.tabletRightCol}>
            {selectorTabs}
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.tabletScrollContent}
            >
              {contenidoTabs}
            </ScrollView>
          </View>
        </View>
      ) : (
        <View style={styles.phoneContainer}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.phoneScroll}>
            <View style={styles.heroWrapper}>
              <Image
                source={{ uri: receta.imagenUrl }}
                style={styles.heroImage}
                resizeMode="cover"
              />
              <View style={styles.heroTopOverlay}>{barraSuperior}</View>
            </View>

            <View style={styles.phoneBody}>
              <Text style={styles.recipeTitle}>{receta.titulo}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={16} color={Colors.AmarilloEstrella} />
                <Text style={styles.ratingBold}>{receta.valoracion.toFixed(1)}</Text>
                <Text style={styles.reviewsText}>({receta.numResenas} reseñas)</Text>
              </View>

              {!esLocal && (
                <Pressable
                  onPress={() => importarRecetaApi(receta)}
                  style={styles.saveLocalBanner}
                >
                  <Ionicons name="bookmark-outline" size={16} color={Colors.Terracota} />
                  <Text style={styles.saveLocalText}>Guardar receta de TheMealDB en local</Text>
                </Pressable>
              )}

              {tarjetaResumen}
              {selectorTabs}
              {contenidoTabs}
            </View>
          </ScrollView>

          <View style={styles.stickyFooter}>{botonCocinar}</View>
        </View>
      )}

      {avisoCompra && (
        <View style={styles.toast}>
          <Ionicons name="checkmark-circle" size={18} color={Colors.SuperficieBlanco} />
          <Text style={styles.toastText}>Ingredientes agregados a tu lista de compras</Text>
        </View>
      )}

      <Modal
        visible={mostrarEliminar}
        transparent
        animationType="fade"
        onRequestClose={() => setMostrarEliminar(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalDialog}>
            <Text style={styles.modalTitle}>¿Eliminar receta?</Text>
            <Text style={styles.modalDesc}>Esta acción no se puede deshacer.</Text>
            <View style={styles.modalActions}>
              <Pressable
                onPress={() => setMostrarEliminar(false)}
                style={styles.modalCancelBtn}
              >
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setMostrarEliminar(false);
                  eliminarReceta(receta.id);
                  router.back();
                }}
                style={styles.modalDeleteBtn}
              >
                <Text style={styles.modalDeleteText}>Eliminar Receta</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.FondoCrema,
  },
  emptyCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.TextoSecundario,
  },
  backPill: {
    backgroundColor: Colors.Terracota,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  backPillText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
  },
  phoneContainer: {
    flex: 1,
  },
  phoneScroll: {
    paddingBottom: 24,
  },
  heroWrapper: {
    height: 250,
    width: '100%',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  heroTopOverlay: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
  },
  topActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rightActions: {
    flexDirection: 'row',
    gap: 10,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneBody: {
    padding: 20,
    gap: 14,
  },
  tabletContainer: {
    flex: 1,
    flexDirection: 'row',
    padding: 24,
    gap: 24,
  },
  tabletLeftCol: {
    flex: 0.42,
    gap: 12,
  },
  tabletImage: {
    width: '100%',
    height: 220,
    borderRadius: 20,
  },
  tabletRightCol: {
    flex: 0.58,
    gap: 14,
  },
  tabletScrollContent: {
    paddingBottom: 24,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingBold: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  reviewsText: {
    fontSize: 13,
    color: Colors.TextoSecundario,
  },
  saveLocalBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.TerracotaFondo,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  saveLocalText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  summaryCard: {
    flexDirection: 'row',
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    alignItems: 'center',
  },
  summaryCol: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  summaryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: Colors.TextoSecundario,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  summaryDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.BordeSuave,
  },
  tabsPill: {
    flexDirection: 'row',
    backgroundColor: Colors.GrisPildora,
    borderRadius: 24,
    padding: 4,
  },
  pillOption: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
  },
  pillOptionActive: {
    backgroundColor: Colors.Terracota,
  },
  pillText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.TextoSecundario,
  },
  pillTextActive: {
    color: Colors.SuperficieBlanco,
  },
  tabSection: {
    gap: 8,
  },
  ingredientsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  addShoppingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderColor: Colors.TerracotaSuave,
    backgroundColor: Colors.SuperficieBlanco,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 18,
  },
  addShoppingText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  ingredientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  ingredientLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.TextoSecundario,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.Terracota,
    borderColor: Colors.Terracota,
  },
  ingredientName: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.TextoPrincipal,
    flex: 1,
  },
  ingredientQty: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.Terracota,
    marginLeft: 8,
  },
  stepCard: {
    flexDirection: 'row',
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    gap: 12,
  },
  stepBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.Terracota,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
    fontSize: 14,
  },
  stepBody: {
    flex: 1,
    gap: 4,
  },
  stepPhase: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  stepText: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.TextoSecundario,
  },
  stickyFooter: {
    backgroundColor: Colors.SuperficieBlanco,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.BordeSuave,
  },
  cookButton: {
    backgroundColor: Colors.Terracota,
    borderRadius: 26,
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  cookButtonText: {
    color: Colors.SuperficieBlanco,
    fontSize: 16,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.85,
  },
  toast: {
    position: 'absolute',
    bottom: 84,
    left: 24,
    right: 24,
    backgroundColor: Colors.TextoPrincipal,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  toastText: {
    color: Colors.SuperficieBlanco,
    fontSize: 13,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(43, 33, 30, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalDialog: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 20,
    padding: 22,
    gap: 10,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  modalDesc: {
    fontSize: 14,
    color: Colors.TextoSecundario,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 10,
  },
  modalCancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  modalCancelText: {
    color: Colors.TextoSecundario,
    fontWeight: '600',
  },
  modalDeleteBtn: {
    backgroundColor: Colors.Terracota,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  modalDeleteText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
  },
});
