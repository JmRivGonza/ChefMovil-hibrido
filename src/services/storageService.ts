import AsyncStorage from '@react-native-async-storage/async-storage';
import { IngredienteCompra, Receta } from '@/models/Receta';
import { COMPRAS_INICIALES, RECETAS_INICIALES } from './seedData';

const CLAVE_RECETAS = '@chefmovil_recetas_v1';
const CLAVE_COMPRAS = '@chefmovil_compras_v1';

/**
 * Servicio de persistencia local usando AsyncStorage.
 * Equivale a los DAOs de Room en la versión nativa (UT2):
 * lee/escribe las listas como JSON en el almacenamiento del dispositivo o navegador.
 */
export async function cargarRecetasLocales(): Promise<Receta[]> {
  try {
    const guardado = await AsyncStorage.getItem(CLAVE_RECETAS);
    if (!guardado) {
      await AsyncStorage.setItem(CLAVE_RECETAS, JSON.stringify(RECETAS_INICIALES));
      return RECETAS_INICIALES;
    }
    const parsed: Receta[] = JSON.parse(guardado);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      await AsyncStorage.setItem(CLAVE_RECETAS, JSON.stringify(RECETAS_INICIALES));
      return RECETAS_INICIALES;
    }
    return parsed;
  } catch {
    return RECETAS_INICIALES;
  }
}

export async function guardarRecetasLocales(recetas: Receta[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CLAVE_RECETAS, JSON.stringify(recetas));
  } catch {
    // Evitamos cerrar la app si falla el almacenamiento en algún entorno restringido
  }
}

export async function cargarListaCompras(): Promise<IngredienteCompra[]> {
  try {
    const guardado = await AsyncStorage.getItem(CLAVE_COMPRAS);
    if (guardado === null) {
      await AsyncStorage.setItem(CLAVE_COMPRAS, JSON.stringify(COMPRAS_INICIALES));
      return COMPRAS_INICIALES;
    }
    const parsed: IngredienteCompra[] = JSON.parse(guardado);
    return Array.isArray(parsed) ? parsed : COMPRAS_INICIALES;
  } catch {
    return COMPRAS_INICIALES;
  }
}

export async function guardarListaCompras(items: IngredienteCompra[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CLAVE_COMPRAS, JSON.stringify(items));
  } catch {
    // Silencioso en UI
  }
}
