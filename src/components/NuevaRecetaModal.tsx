import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { IngredienteItem, NivelDificultad, PasoItem } from '@/models/Receta';
import { Colors } from '@/theme/colors';

interface NuevaRecetaModalProps {
  visible: boolean;
  onCerrar: () => void;
  onGuardar: (datos: {
    titulo: string;
    tiempoMinutos: number;
    porciones: number;
    nivel: NivelDificultad;
    imagenUrl: string;
    ingredientes: IngredienteItem[];
    pasos: PasoItem[];
  }) => void;
}

const IMAGEN_POR_DEFECTO =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80';

const NIVELES: NivelDificultad[] = ['Fácil', 'Medio', 'Difícil'];

/**
 * Formulario modal para crear una nueva receta (CRUD Create en AsyncStorage).
 * Equivalente a NuevaRecetaDialog.kt en Jetpack Compose (UT2).
 */
export function NuevaRecetaModal({ visible, onCerrar, onGuardar }: NuevaRecetaModalProps) {
  const [titulo, setTitulo] = useState('');
  const [tiempo, setTiempo] = useState('25');
  const [porciones, setPorciones] = useState('2');
  const [nivel, setNivel] = useState<NivelDificultad>('Fácil');
  const [ingredientesTexto, setIngredientesTexto] = useState('');
  const [pasosTexto, setPasosTexto] = useState('');
  const [error, setError] = useState(false);

  function resetearFormulario() {
    setTitulo('');
    setTiempo('25');
    setPorciones('2');
    setNivel('Fácil');
    setIngredientesTexto('');
    setPasosTexto('');
    setError(false);
  }

  function manejarGuardar() {
    if (!titulo.trim() || !ingredientesTexto.trim()) {
      setError(true);
      return;
    }

    const ingredientes: IngredienteItem[] = ingredientesTexto
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((linea) => {
        const partes = linea.split(/[:\-]/);
        if (partes.length >= 2) {
          return { nombre: partes[0].trim(), cantidad: partes.slice(1).join(' ').trim() };
        }
        return { nombre: linea, cantidad: '1 un.' };
      });

    const pasosLineas = pasosTexto
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const pasos: PasoItem[] =
      pasosLineas.length > 0
        ? pasosLineas.map((instruccion, index) => ({
            numero: index + 1,
            fase: `Paso ${index + 1}`,
            instruccion,
            imagenUrl: IMAGEN_POR_DEFECTO,
          }))
        : [
            {
              numero: 1,
              fase: 'Preparación general',
              instruccion: 'Sigue las instrucciones estándar para cocinar esta receta.',
              imagenUrl: IMAGEN_POR_DEFECTO,
            },
          ];

    onGuardar({
      titulo: titulo.trim(),
      tiempoMinutos: Math.max(1, parseInt(tiempo, 10) || 20),
      porciones: Math.max(1, parseInt(porciones, 10) || 2),
      nivel,
      imagenUrl: IMAGEN_POR_DEFECTO,
      ingredientes,
      pasos,
    });
    resetearFormulario();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCerrar}>
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <Text style={styles.title}>Nueva Receta</Text>

          <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
            {error && (
              <Text style={styles.errorText}>
                Por favor completa el título y al menos un ingrediente.
              </Text>
            )}

            <Text style={styles.label}>Título de la receta</Text>
            <TextInput
              value={titulo}
              onChangeText={(t) => {
                setTitulo(t);
                if (error) setError(false);
              }}
              placeholder="Ej. Tortilla de patatas casera"
              placeholderTextColor={Colors.TextoSecundario}
              style={styles.input}
            />

            <View style={styles.rowInputs}>
              <View style={styles.halfCol}>
                <Text style={styles.label}>Minutos</Text>
                <TextInput
                  value={tiempo}
                  onChangeText={(t) => setTiempo(t.replace(/[^0-9]/g, ''))}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
              <View style={styles.halfCol}>
                <Text style={styles.label}>Porciones</Text>
                <TextInput
                  value={porciones}
                  onChangeText={(t) => setPorciones(t.replace(/[^0-9]/g, ''))}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
            </View>

            <Text style={styles.label}>Nivel de dificultad</Text>
            <View style={styles.levelRow}>
              {NIVELES.map((item) => {
                const activo = nivel === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => setNivel(item)}
                    style={[styles.levelChip, activo && styles.levelChipActive]}
                  >
                    <Text style={[styles.levelChipText, activo && styles.levelChipTextActive]}>
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.label}>Ingredientes (uno por línea, ej: Tomates : 2 un.)</Text>
            <TextInput
              value={ingredientesTexto}
              onChangeText={(t) => {
                setIngredientesTexto(t);
                if (error) setError(false);
              }}
              placeholder={'Patatas : 4 un.\nHuevos : 5 un.'}
              placeholderTextColor={Colors.TextoSecundario}
              multiline
              numberOfLines={3}
              style={[styles.input, styles.multiline]}
            />

            <Text style={styles.label}>Pasos (uno por línea)</Text>
            <TextInput
              value={pasosTexto}
              onChangeText={setPasosTexto}
              placeholder={'Pela y corta las patatas.\nCuaja el huevo a fuego lento.'}
              placeholderTextColor={Colors.TextoSecundario}
              multiline
              numberOfLines={3}
              style={[styles.input, styles.multiline]}
            />
          </ScrollView>

          <View style={styles.actions}>
            <Pressable
              onPress={() => {
                resetearFormulario();
                onCerrar();
              }}
              style={styles.cancelButton}
            >
              <Text style={styles.cancelText}>Cancelar</Text>
            </Pressable>
            <Pressable onPress={manejarGuardar} style={styles.saveButton}>
              <Text style={styles.saveText}>Guardar Receta</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(43, 33, 30, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  dialog: {
    width: '100%',
    maxWidth: 480,
    maxHeight: '88%',
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 22,
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
    marginBottom: 12,
  },
  scroll: {
    maxHeight: 420,
  },
  errorText: {
    color: Colors.RojoAlerta,
    fontSize: 13,
    marginBottom: 10,
    fontWeight: '600',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.TextoSecundario,
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    backgroundColor: Colors.FondoCrema,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: Colors.TextoPrincipal,
  },
  multiline: {
    minHeight: 76,
    textAlignVertical: 'top',
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  halfCol: {
    flex: 1,
  },
  levelRow: {
    flexDirection: 'row',
    gap: 8,
  },
  levelChip: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 12,
    backgroundColor: Colors.GrisPildora,
    alignItems: 'center',
  },
  levelChipActive: {
    backgroundColor: Colors.Terracota,
  },
  levelChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.TextoSecundario,
  },
  levelChipTextActive: {
    color: Colors.SuperficieBlanco,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 16,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  cancelText: {
    color: Colors.TextoSecundario,
    fontWeight: '600',
  },
  saveButton: {
    backgroundColor: Colors.Terracota,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 12,
  },
  saveText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
  },
});
