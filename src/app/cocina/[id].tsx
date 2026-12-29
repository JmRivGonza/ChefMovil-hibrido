import { Ionicons } from '@expo/vector-icons';
import { useKeepAwake } from 'expo-keep-awake';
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
 * Pantalla Modo Cocina paso a paso con KeepAwake activo y vista dividida en Tablet.
 * Equivalente a ModoCocinaScreen.kt (UT2).
 */
export default function ModoCocinaScreen() {
  useKeepAwake();

  const { width } = useWindowDimensions();
  const esTablet = width >= 720;

  const { id } = useLocalSearchParams<{ id: string }>();
  const recetaId = id ?? '1';
  const { buscarPorId } = useChef();
  const receta = buscarPorId(recetaId);

  const [pasoIndex, setPasoIndex] = useState(0);
  const [mostrarAvisoVoz, setMostrarAvisoVoz] = useState(false);

  if (!receta) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyCenter}>
          <Text style={styles.emptyText}>Receta no encontrada</Text>
          <Pressable style={styles.exitBtn} onPress={() => router.back()}>
            <Text style={styles.exitBtnText}>✕ Salir</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const pasos =
    receta.pasos.length > 0
      ? receta.pasos
      : [
          {
            numero: 1,
            fase: 'Cocción general',
            instruccion: `Sigue los pasos tradicionales para preparar ${receta.titulo}.`,
            imagenUrl: receta.imagenUrl,
          },
        ];

  const totalPasos = pasos.length;
  const indiceSeguro = Math.min(Math.max(pasoIndex, 0), totalPasos - 1);
  const pasoActual = pasos[indiceSeguro];
  const porcentaje = Math.round(((indiceSeguro + 1) / totalPasos) * 100);
  const esPrimero = indiceSeguro === 0;
  const esUltimo = indiceSeguro === totalPasos - 1;

  const barraSuperior = (
    <View style={styles.topBar}>
      <View style={styles.titleCol}>
        <Text style={styles.recipeTitle} numberOfLines={1}>
          {receta.titulo}
        </Text>
        <View style={styles.wakeRow}>
          <Ionicons name="lock-closed-outline" size={13} color={Colors.VerdeCompletado} />
          <Text style={styles.wakeText}>Modo Cocina activo: La pantalla permanecerá encendida.</Text>
        </View>
      </View>

      <Pressable style={styles.exitBtn} onPress={() => router.back()}>
        <Text style={styles.exitBtnText}>✕ Salir</Text>
      </Pressable>
    </View>
  );

  const bloqueProgresoYBotones = (
    <View style={styles.controlsWrapper}>
      <View style={styles.progressHeader}>
        <Text style={styles.progressLabel}>PROGRESO</Text>
        <Text style={styles.progressPercent}>{porcentaje}% Completado</Text>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${porcentaje}%` }]} />
      </View>

      <View style={styles.buttonsRow}>
        <Pressable
          disabled={esPrimero}
          onPress={() => setPasoIndex((p) => Math.max(0, p - 1))}
          style={[styles.prevButton, esPrimero && styles.disabledButton]}
        >
          <Text style={styles.prevButtonText}>← Anterior</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            if (esUltimo) {
              router.back();
            } else {
              setPasoIndex((p) => Math.min(totalPasos - 1, p + 1));
            }
          }}
          style={[styles.nextButton, esUltimo && styles.finishButton]}
        >
          <Text style={styles.nextButtonText}>
            {esUltimo ? 'Finalizar ✓' : 'Siguiente →'}
          </Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.container, esTablet && styles.containerTablet]}>
        {barraSuperior}

        {esTablet ? (
          <View style={styles.tabletSplit}>
            <View style={styles.tabletLeft}>
              <View style={styles.tabletImageCard}>
                <Image
                  source={{ uri: pasoActual.imagenUrl || receta.imagenUrl }}
                  style={styles.fullImage}
                  resizeMode="cover"
                />
              </View>

              <Pressable
                onPress={() => setMostrarAvisoVoz(true)}
                style={styles.voiceBanner}
              >
                <View style={styles.micBadge}>
                  <Ionicons name="mic" size={18} color={Colors.SuperficieBlanco} />
                </View>
                <Text style={styles.voiceBannerText}>Asistente de voz: Di Siguiente paso</Text>
              </Pressable>
            </View>

            <View style={styles.tabletRight}>
              <View>
                <Text style={styles.pasoContadorTablet}>
                  Paso {indiceSeguro + 1} de {totalPasos}
                </Text>
                <Text style={styles.pasoFaseTablet}>{pasoActual.fase}</Text>

                <View style={styles.instructionCardTablet}>
                  <Text style={styles.instructionTextTablet}>“{pasoActual.instruccion}”</Text>
                </View>
              </View>

              {bloqueProgresoYBotones}
            </View>
          </View>
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.phoneScroll}
          >
            <View style={styles.phoneMain}>
              <Text style={styles.pasoContadorPhone}>
                Paso {indiceSeguro + 1} de {totalPasos}
              </Text>
              <Text style={styles.pasoFasePhone}>{pasoActual.fase}</Text>

              <View style={styles.instructionCardPhone}>
                <Text style={styles.instructionTextPhone}>“{pasoActual.instruccion}”</Text>
                <Image
                  source={{ uri: pasoActual.imagenUrl || receta.imagenUrl }}
                  style={styles.phoneStepImage}
                  resizeMode="cover"
                />
              </View>
            </View>

            {bloqueProgresoYBotones}
          </ScrollView>
        )}
      </View>

      <Modal
        visible={mostrarAvisoVoz}
        transparent
        animationType="fade"
        onRequestClose={() => setMostrarAvisoVoz(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalDialog}>
            <Text style={styles.modalTitle}>Asistente de voz en mantenimiento</Text>
            <Text style={styles.modalDesc}>
              El reconocimiento de comandos por voz está actualmente en mantenimiento y estará
              disponible en una próxima actualización. Mientras tanto, utiliza los botones
              inferiores para avanzar entre pasos.
            </Text>
            <Pressable
              onPress={() => setMostrarAvisoVoz(false)}
              style={styles.modalCloseBtn}
            >
              <Text style={styles.modalCloseText}>Cerrar</Text>
            </Pressable>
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
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  containerTablet: {
    paddingHorizontal: 28,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  titleCol: {
    flex: 1,
  },
  recipeTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  wakeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  wakeText: {
    fontSize: 12,
    color: Colors.TextoSecundario,
    flexShrink: 1,
  },
  exitBtn: {
    backgroundColor: Colors.SuperficieBlanco,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  exitBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  phoneScroll: {
    flexGrow: 1,
    justifyContent: 'space-between',
    gap: 24,
  },
  phoneMain: {
    gap: 4,
  },
  pasoContadorPhone: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.Terracota,
    textAlign: 'center',
  },
  pasoFasePhone: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.TextoSecundario,
    textAlign: 'center',
    marginBottom: 16,
  },
  instructionCardPhone: {
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    gap: 16,
  },
  instructionTextPhone: {
    fontSize: 19,
    lineHeight: 28,
    fontWeight: '500',
    color: Colors.TextoPrincipal,
    textAlign: 'center',
  },
  phoneStepImage: {
    width: '100%',
    height: 190,
    borderRadius: 14,
  },
  tabletSplit: {
    flex: 1,
    flexDirection: 'row',
    gap: 24,
  },
  tabletLeft: {
    flex: 0.45,
    gap: 12,
  },
  tabletImageCard: {
    flex: 1,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: Colors.SuperficieBlanco,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  voiceBanner: {
    backgroundColor: Colors.TerracotaFondo,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  micBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.Terracota,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceBannerText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.Terracota,
    flexShrink: 1,
  },
  tabletRight: {
    flex: 0.55,
    justifyContent: 'space-between',
  },
  pasoContadorTablet: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  pasoFaseTablet: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.TextoSecundario,
    marginBottom: 18,
  },
  instructionCardTablet: {
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 18,
    padding: 24,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  instructionTextTablet: {
    fontSize: 21,
    lineHeight: 32,
    color: Colors.TextoPrincipal,
  },
  controlsWrapper: {
    gap: 10,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
    color: Colors.TextoSecundario,
  },
  progressPercent: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  progressTrack: {
    width: '100%',
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.GrisPildora,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.Terracota,
    borderRadius: 4,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 8,
  },
  prevButton: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.SuperficieBlanco,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.45,
  },
  prevButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  nextButton: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.Terracota,
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishButton: {
    backgroundColor: Colors.VerdeCompletado,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.SuperficieBlanco,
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
    maxWidth: 400,
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 20,
    padding: 22,
    gap: 12,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  modalDesc: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.TextoSecundario,
  },
  modalCloseBtn: {
    backgroundColor: Colors.Terracota,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 6,
  },
  modalCloseText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
    fontSize: 15,
  },
});
