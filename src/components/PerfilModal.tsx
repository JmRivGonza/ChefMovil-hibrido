import { Ionicons } from '@expo/vector-icons';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/theme/colors';

interface PerfilModalProps {
  visible: boolean;
  recetasCount: number;
  favoritasCount: number;
  comprasCount: number;
  usandoFirebase?: boolean;
  onCerrar: () => void;
}

/**
 * Diálogo modal con el perfil culinario del usuario y sus estadísticas reactivas.
 * Equivalente a PerfilUsuarioDialog en Components.kt (UT2).
 */
export function PerfilModal({
  visible,
  recetasCount,
  favoritasCount,
  comprasCount,
  usandoFirebase = false,
  onCerrar,
}: PerfilModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCerrar}>
      <View style={styles.backdrop}>
        <View style={styles.dialog}>
          <View style={styles.avatar}>
            <Ionicons name="restaurant" size={34} color={Colors.Terracota} />
          </View>

          <Text style={styles.name}>Chef Jonay</Text>
          <Text style={styles.rank}>Chef Creativo • Versión Híbrida UT3</Text>

          <View
            style={[
              styles.syncBadge,
              usandoFirebase ? styles.syncBadgeOnline : styles.syncBadgeLocal,
            ]}
          >
            <Ionicons
              name={usandoFirebase ? 'cloud-done' : 'phone-portrait-outline'}
              size={14}
              color={usandoFirebase ? Colors.VerdeCompletado : Colors.TextoSecundario}
            />
            <Text
              style={[
                styles.syncText,
                { color: usandoFirebase ? Colors.VerdeCompletado : Colors.TextoSecundario },
              ]}
            >
              {usandoFirebase ? 'Conectado a Firebase Firestore' : 'Modo local (AsyncStorage)'}
            </Text>
          </View>

          <View style={styles.statsBox}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{recetasCount}</Text>
              <Text style={styles.statLabel}>Recetas</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{favoritasCount}</Text>
              <Text style={styles.statLabel}>Favoritas</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{comprasCount}</Text>
              <Text style={styles.statLabel}>En Compra</Text>
            </View>
          </View>

          <View style={styles.tipBox}>
            <View style={styles.tipHeader}>
              <Ionicons name="star" size={16} color={Colors.Terracota} />
              <Text style={styles.tipTitle}>Tip del Chef del Día</Text>
            </View>
            <Text style={styles.tipText}>
              Saca la carne de la nevera 30 min antes de sellar para una cocción homogénea y
              jugosa.
            </Text>
          </View>

          <Pressable onPress={onCerrar} style={styles.closeButton}>
            <Text style={styles.closeText}>Cerrar</Text>
          </Pressable>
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
    padding: 24,
  },
  dialog: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: Colors.TerracotaFondo,
    borderWidth: 2,
    borderColor: Colors.Terracota,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  rank: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.Terracota,
    marginTop: 2,
  },
  syncBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    marginTop: 8,
  },
  syncBadgeOnline: {
    backgroundColor: '#E8F5E9',
  },
  syncBadgeLocal: {
    backgroundColor: Colors.GrisPildora,
  },
  syncText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    width: '100%',
    backgroundColor: Colors.FondoCrema,
    borderRadius: 16,
    paddingVertical: 14,
    marginTop: 18,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.TextoSecundario,
    marginTop: 2,
  },
  divider: {
    width: 1,
    height: 28,
    backgroundColor: Colors.BordeSuave,
  },
  tipBox: {
    width: '100%',
    backgroundColor: Colors.TerracotaFondo,
    borderRadius: 14,
    padding: 12,
    marginTop: 16,
    gap: 4,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.Terracota,
  },
  tipText: {
    fontSize: 13,
    lineHeight: 18,
    color: Colors.TextoPrincipal,
  },
  closeButton: {
    marginTop: 18,
    width: '100%',
    backgroundColor: Colors.Terracota,
    borderRadius: 18,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeText: {
    color: Colors.SuperficieBlanco,
    fontWeight: '700',
    fontSize: 15,
  },
});
