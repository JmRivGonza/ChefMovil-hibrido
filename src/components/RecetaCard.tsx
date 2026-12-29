import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Receta } from '@/models/Receta';
import { Colors } from '@/theme/colors';

interface RecetaCardProps {
  receta: Receta;
  variant?: 'carousel' | 'row' | 'grid';
  onPress: () => void;
  onToggleFavorita: () => void;
  cardWidth?: number;
}

/**
 * Tarjeta reutilizable de receta con 3 variantes visuales (carrusel, fila vertical y cuadrícula).
 * Equivalente a TarjetaRecetaCarrusel, TarjetaRecetaFilaVertical y TarjetaRecetaGrid (UT2).
 */
export function RecetaCard({
  receta,
  variant = 'row',
  onPress,
  onToggleFavorita,
  cardWidth,
}: RecetaCardProps) {
  if (variant === 'row') {
    return (
      <Pressable
        style={({ pressed }) => [styles.rowCard, pressed && styles.pressed]}
        onPress={onPress}
      >
        <Image source={{ uri: receta.imagenUrl }} style={styles.rowImage} resizeMode="cover" />
        <View style={styles.rowInfo}>
          <View style={styles.rowTitleLine}>
            <Text style={styles.rowTitle} numberOfLines={1}>
              {receta.titulo}
            </Text>
            {receta.origen === 'api' && (
              <View style={styles.apiBadge}>
                <Text style={styles.apiBadgeText}>API</Text>
              </View>
            )}
          </View>
          <Text style={styles.rowMeta}>
            {receta.tiempoMinutos} min • {receta.porciones} raciones
          </Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={14} color={Colors.AmarilloEstrella} />
            <Text style={styles.ratingText}>{receta.valoracion.toFixed(1)}</Text>
            <Text style={styles.reviewsText}>({receta.numResenas} reseñas)</Text>
          </View>
        </View>
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onToggleFavorita();
          }}
          hitSlop={10}
          style={styles.rowHeartButton}
        >
          <Ionicons
            name={receta.esFavorita ? 'heart' : 'heart-outline'}
            size={22}
            color={receta.esFavorita ? Colors.Terracota : Colors.TextoSecundario}
          />
        </Pressable>
      </Pressable>
    );
  }

  const esGrid = variant === 'grid';

  return (
    <Pressable
      style={({ pressed }) => [
        styles.verticalCard,
        esGrid ? { width: cardWidth ?? '100%' } : styles.carouselWidth,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={esGrid ? styles.gridImageBox : styles.carouselImageBox}>
        <Image source={{ uri: receta.imagenUrl }} style={styles.fullImage} resizeMode="cover" />
        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            onToggleFavorita();
          }}
          hitSlop={8}
          style={styles.floatingHeart}
        >
          <Ionicons
            name={receta.esFavorita ? 'heart' : 'heart-outline'}
            size={18}
            color={receta.esFavorita ? Colors.Terracota : Colors.TextoSecundario}
          />
        </Pressable>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {receta.titulo}
        </Text>
        <View style={styles.metaFooter}>
          <View style={styles.metaLeft}>
            <Ionicons name="time-outline" size={14} color={Colors.TextoSecundario} />
            <Text style={styles.metaText}>{receta.tiempoMinutos} min</Text>
          </View>
          <View style={styles.metaLeft}>
            <Ionicons name="star" size={14} color={Colors.AmarilloEstrella} />
            <Text style={styles.ratingText}>{receta.valoracion.toFixed(1)}</Text>
          </View>
          <View style={styles.levelPill}>
            <Text style={styles.levelText}>{receta.nivel}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  verticalCard: {
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
  },
  carouselWidth: {
    width: 224,
  },
  carouselImageBox: {
    width: '100%',
    height: 130,
  },
  gridImageBox: {
    width: '100%',
    height: 150,
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  floatingHeart: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    padding: 12,
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  metaFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: Colors.TextoSecundario,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  reviewsText: {
    fontSize: 12,
    color: Colors.TextoSecundario,
  },
  levelPill: {
    backgroundColor: Colors.GrisPildora,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  levelText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.TextoSecundario,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.SuperficieBlanco,
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.BordeSuave,
    gap: 12,
  },
  rowImage: {
    width: 76,
    height: 76,
    borderRadius: 12,
  },
  rowInfo: {
    flex: 1,
    gap: 4,
  },
  rowTitleLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  rowTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: Colors.TextoPrincipal,
  },
  apiBadge: {
    backgroundColor: Colors.TerracotaSuave,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  apiBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: Colors.TerracotaOscuro,
  },
  rowMeta: {
    fontSize: 12,
    color: Colors.TextoSecundario,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowHeartButton: {
    padding: 6,
  },
  pressed: {
    opacity: 0.88,
  },
});
