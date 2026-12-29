import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChef } from '@/state/ChefContext';
import { Colors } from '@/theme/colors';

/**
 * Pantalla Lista de Compras con CRUD completo sobre AsyncStorage.
 * Al marcar un ingrediente se tacha automáticamente con textDecorationLine: 'line-through'.
 */
export default function ComprasScreen() {
  const {
    listaCompras,
    anadirIngredienteCompra,
    toggleIngredienteComprado,
    eliminarIngredienteCompra,
    limpiarComprados,
  } = useChef();

  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('');

  const compradosCount = listaCompras.filter((i) => i.comprado).length;

  function manejarAnadir() {
    if (!nombre.trim()) return;
    anadirIngredienteCompra(nombre, cantidad);
    setNombre('');
    setCantidad('');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View style={styles.headerTextCol}>
            <Text style={styles.titulo}>Lista de Compras</Text>
            <Text style={styles.subtitulo}>
              Ingredientes para tu próxima compra en el supermercado
            </Text>
          </View>

          {compradosCount > 0 && (
            <Pressable onPress={limpiarComprados} style={styles.cleanChip}>
              <Ionicons name="trash-bin-outline" size={16} color={Colors.Terracota} />
              <Text style={styles.cleanChipText}>Limpiar ({compradosCount})</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.formCard}>
          <TextInput
            value={nombre}
            onChangeText={setNombre}
            placeholder="Ingrediente (ej. Mantequilla sin sal)"
            placeholderTextColor={Colors.TextoSecundario}
            style={styles.input}
          />
          <View style={styles.amountRow}>
            <TextInput
              value={cantidad}
              onChangeText={setCantidad}
              onSubmitEditing={manejarAnadir}
              placeholder="Cantidad (ej. 2 cucharadas)"
              placeholderTextColor={Colors.TextoSecundario}
              style={[styles.input, styles.amountInput]}
            />
            <Pressable onPress={manejarAnadir} style={styles.addButton}>
              <Ionicons name="add" size={20} color={Colors.SuperficieBlanco} />
              <Text style={styles.addButtonText}>Añadir</Text>
            </Pressable>
          </View>
        </View>

        {listaCompras.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons
              name="cart-outline"
              size={52}
              color={Colors.TextoSecundario}
              style={{ opacity: 0.45 }}
            />
            <Text style={styles.emptyTitle}>Tu lista de compras está vacía.</Text>
            <Text style={styles.emptySub}>
              Agrega ingredientes arriba o desde cualquier receta.
            </Text>
          </View>
        ) : (
          <FlatList
            data={listaCompras}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => toggleIngredienteComprado(item.id)}
                style={[styles.itemCard, item.comprado && styles.itemCardDone]}
              >
                <View style={styles.itemLeft}>
                  <View style={[styles.checkbox, item.comprado && styles.checkboxChecked]}>
                    {item.comprado && (
                      <Ionicons name="checkmark" size={16} color={Colors.SuperficieBlanco} />
                    )}
                  </View>
                  <View style={styles.itemTextCol}>
                    <Text style={[styles.itemName, item.comprado && styles.itemNameDone]}>
                      {item.nombre}
                    </Text>
                    {item.cantidad.length > 0 && (
                      <Text style={[styles.itemQty, item.comprado && styles.itemQtyDone]}>
                        {item.cantidad}
                      </Text>
                    )}
                  </View>
                </View>

                <Pressable
                  onPress={() => eliminarIngredienteCompra(item.id)}
                  hitSlop={10}
                  style={styles.deleteIcon}
                >
                  <Ionicons name="trash-outline" size={20} color={Colors.TextoSecundario} />
                </Pressable>
              </Pressable>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  headerTextCol: {
    flex: 1,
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
  cleanChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.TerracotaFondo,
    borderWidth: 1,
    borderColor: Colors.TerracotaSuave,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  cleanChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  formCard: {
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 18,
    padding: 14,
    marginTop: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    gap: 8,
  },
  input: {
    backgroundColor: Colors.FondoCrema,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    color: Colors.TextoPrincipal,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  amountInput: {
    flex: 1,
  },
  addButton: {
    backgroundColor: Colors.Terracota,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addButtonText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 30,
  },
  itemCard: {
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
  itemCardDone: {
    backgroundColor: Colors.GrisPildora,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.TextoSecundario,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.SuperficieBlanco,
  },
  checkboxChecked: {
    backgroundColor: Colors.VerdeCompletado,
    borderColor: Colors.VerdeCompletado,
  },
  itemTextCol: {
    flex: 1,
  },
  itemName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.TextoPrincipal,
  },
  itemNameDone: {
    color: Colors.TextoSecundario,
    textDecorationLine: 'line-through',
    fontWeight: '400',
  },
  itemQty: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.Terracota,
    marginTop: 2,
  },
  itemQtyDone: {
    color: Colors.TextoSecundario,
  },
  deleteIcon: {
    padding: 4,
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
