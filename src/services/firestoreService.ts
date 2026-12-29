import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
  Unsubscribe,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { IngredienteCompra, Receta } from '@/models/Receta';
import { db } from './firebaseConfig';
import { COMPRAS_INICIALES, RECETAS_INICIALES } from './seedData';

const COLECCION_RECETAS = 'recetas';
const COLECCION_COMPRAS = 'lista_compras';

/**
 * Firestore no permite guardar campos con valor `undefined`.
 * Normalizamos la receta antes de enviarla a la nube.
 */
function prepararRecetaParaFirestore(receta: Receta): Receta {
  return {
    ...receta,
    origen: receta.origen ?? 'local',
    ingredientes: receta.ingredientes ?? [],
    pasos: receta.pasos ?? [],
  };
}

/**
 * Comprueba si las colecciones de Firestore están vacías la primera vez
 * y carga las recetas y lista de compras iniciales mediante un lote (writeBatch).
 */
export async function asegurarDatosInicialesFirestore(): Promise<void> {
  if (!db) return;

  const recetasSnap = await getDocs(collection(db, COLECCION_RECETAS));
  if (recetasSnap.empty) {
    const batchRecetas = writeBatch(db);
    for (const receta of RECETAS_INICIALES) {
      const ref = doc(db, COLECCION_RECETAS, receta.id);
      batchRecetas.set(ref, prepararRecetaParaFirestore(receta));
    }
    await batchRecetas.commit();
  }

  const comprasSnap = await getDocs(collection(db, COLECCION_COMPRAS));
  if (comprasSnap.empty) {
    const batchCompras = writeBatch(db);
    for (const item of COMPRAS_INICIALES) {
      const ref = doc(db, COLECCION_COMPRAS, item.id);
      batchCompras.set(ref, item);
    }
    await batchCompras.commit();
  }
}

/**
 * Escucha en tiempo real la colección 'recetas'.
 * Equivalente en Android nativo a `collection("recetas").addSnapshotListener { ... }`.
 */
export function observarRecetasFirestore(
  onData: (recetas: Receta[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  if (!db) return () => {};

  const ref = collection(db, COLECCION_RECETAS);
  return onSnapshot(
    ref,
    (snapshot) => {
      const lista: Receta[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data() as Omit<Receta, 'id'>;
        return {
          ...data,
          id: docSnap.id,
          origen: data.origen ?? 'local',
          ingredientes: Array.isArray(data.ingredientes) ? data.ingredientes : [],
          pasos: Array.isArray(data.pasos) ? data.pasos : [],
        };
      });
      onData(lista);
    },
    (error) => {
      onError?.(error);
    }
  );
}

/**
 * Escucha en tiempo real la colección 'lista_compras'.
 * Equivalente en Android nativo a `collection("lista_compras").addSnapshotListener { ... }`.
 */
export function observarComprasFirestore(
  onData: (compras: IngredienteCompra[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  if (!db) return () => {};

  const ref = collection(db, COLECCION_COMPRAS);
  return onSnapshot(
    ref,
    (snapshot) => {
      const lista: IngredienteCompra[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data() as Omit<IngredienteCompra, 'id'>;
        return {
          ...data,
          id: docSnap.id,
        };
      });
      onData(lista);
    },
    (error) => {
      onError?.(error);
    }
  );
}

/** Crea o sobrescribe una receta en Firestore (equivalente a `.set()`). */
export async function guardarRecetaFirestore(receta: Receta): Promise<void> {
  if (!db) return;
  await setDoc(doc(db, COLECCION_RECETAS, receta.id), prepararRecetaParaFirestore(receta));
}

/** Actualiza el estado de favorita de una receta (equivalente a `.update()`). */
export async function actualizarFavoritaFirestore(
  id: string,
  esFavorita: boolean
): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, COLECCION_RECETAS, id), { esFavorita });
}

/** Elimina una receta de Firestore (equivalente a `.delete()`). */
export async function eliminarRecetaFirestore(id: string): Promise<void> {
  if (!db) return;
  await deleteDoc(doc(db, COLECCION_RECETAS, id));
}

/** Guarda un ingrediente en la lista de compras de Firestore (equivalente a `.set()`). */
export async function guardarIngredienteCompraFirestore(
  item: IngredienteCompra
): Promise<void> {
  if (!db) return;
  await setDoc(doc(db, COLECCION_COMPRAS, item.id), item);
}

/** Guarda varios ingredientes de golpe en la lista de compras usando un lote. */
export async function guardarVariosComprasFirestore(
  items: IngredienteCompra[]
): Promise<void> {
  if (!db || items.length === 0) return;
  const batch = writeBatch(db);
  for (const item of items) {
    batch.set(doc(db, COLECCION_COMPRAS, item.id), item);
  }
  await batch.commit();
}

/** Marca o desmarca un ingrediente como comprado (equivalente a `.update()`). */
export async function actualizarCompradoFirestore(
  id: string,
  comprado: boolean
): Promise<void> {
  if (!db) return;
  await updateDoc(doc(db, COLECCION_COMPRAS, id), { comprado });
}

/** Elimina un ingrediente de la lista de compras (equivalente a `.delete()`). */
export async function eliminarIngredienteCompraFirestore(id: string): Promise<void> {
  if (!db) return;
  await deleteDoc(doc(db, COLECCION_COMPRAS, id));
}

/** Elimina de una sola vez todos los ingredientes ya comprados mediante writeBatch. */
export async function limpiarCompradosFirestore(ids: string[]): Promise<void> {
  if (!db || ids.length === 0) return;
  const batch = writeBatch(db);
  for (const id of ids) {
    batch.delete(doc(db, COLECCION_COMPRAS, id));
  }
  await batch.commit();
}
