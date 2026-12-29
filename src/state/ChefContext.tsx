import React, { createContext, useContext, useEffect, useState } from 'react';
import { IngredienteCompra, IngredienteItem, Receta } from '@/models/Receta';
import { firebaseConfigurado } from '@/services/firebaseConfig';
import {
  actualizarCompradoFirestore,
  actualizarFavoritaFirestore,
  asegurarDatosInicialesFirestore,
  eliminarIngredienteCompraFirestore,
  eliminarRecetaFirestore,
  guardarIngredienteCompraFirestore,
  guardarRecetaFirestore,
  guardarVariosComprasFirestore,
  limpiarCompradosFirestore,
  observarComprasFirestore,
  observarRecetasFirestore,
} from '@/services/firestoreService';
import {
  cargarListaCompras,
  cargarRecetasLocales,
  guardarListaCompras,
  guardarRecetasLocales,
} from '@/services/storageService';

type NuevaRecetaInput = Omit<Receta, 'id' | 'valoracion' | 'numResenas' | 'esFavorita'>;

interface ChefContextValue {
  recetas: Receta[];
  recetasApi: Receta[];
  listaCompras: IngredienteCompra[];
  cargando: boolean;
  usandoFirebase: boolean;
  buscarPorId: (id: string) => Receta | undefined;
  toggleFavorita: (id: string) => void;
  agregarReceta: (nueva: NuevaRecetaInput) => void;
  importarRecetaApi: (receta: Receta) => void;
  eliminarReceta: (id: string) => void;
  anadirIngredienteCompra: (nombre: string, cantidad?: string) => void;
  anadirVariosACompras: (items: IngredienteItem[]) => void;
  toggleIngredienteComprado: (id: string) => void;
  eliminarIngredienteCompra: (id: string) => void;
  limpiarComprados: () => void;
  guardarResultadosApi: (lista: Receta[]) => void;
}

const ChefContext = createContext<ChefContextValue | null>(null);

/**
 * Proveedor de estado global con React Context + useState + useEffect.
 * Cumple el mismo papel que ChefViewModel + RecetaRepository en la app nativa (UT2):
 * si existe configuración de Firebase en .env, sincroniza en tiempo real con Firestore
 * mediante onSnapshot; si no, usa AsyncStorage como respaldo local automático.
 */
export function ChefProvider({ children }: { children: React.ReactNode }) {
  const [recetas, setRecetas] = useState<Receta[]>([]);
  const [recetasApi, setRecetasApi] = useState<Receta[]>([]);
  const [listaCompras, setListaCompras] = useState<IngredienteCompra[]>([]);
  const [cargando, setCargando] = useState(true);
  const [usandoFirebase, setUsandoFirebase] = useState(firebaseConfigurado);

  useEffect(() => {
    let activo = true;
    let unsubRecetas: (() => void) | undefined;
    let unsubCompras: (() => void) | undefined;

    async function cargarRespaldoLocal() {
      const [recetasGuardadas, comprasGuardadas] = await Promise.all([
        cargarRecetasLocales(),
        cargarListaCompras(),
      ]);
      if (!activo) return;
      setRecetas(recetasGuardadas);
      setListaCompras(comprasGuardadas);
      setUsandoFirebase(false);
      setCargando(false);
    }

    async function inicializarDatos() {
      if (!firebaseConfigurado) {
        await cargarRespaldoLocal();
        return;
      }

      try {
        await asegurarDatosInicialesFirestore();
        if (!activo) return;

        setUsandoFirebase(true);

        unsubRecetas = observarRecetasFirestore(
          (lista) => {
            if (!activo) return;
            setRecetas(lista);
            setCargando(false);
          },
          (error) => {
            console.warn('Error escuchando recetas en Firestore, pasando a local:', error);
            unsubRecetas?.();
            unsubCompras?.();
            cargarRespaldoLocal();
          }
        );

        unsubCompras = observarComprasFirestore(
          (lista) => {
            if (!activo) return;
            setListaCompras(lista);
          },
          (error) => {
            console.warn('Error escuchando compras en Firestore, pasando a local:', error);
            unsubRecetas?.();
            unsubCompras?.();
            cargarRespaldoLocal();
          }
        );
      } catch (error) {
        console.warn('No se pudo conectar con Firestore, usando AsyncStorage local:', error);
        await cargarRespaldoLocal();
      }
    }

    inicializarDatos();

    // Limpiamos los listeners de Firestore al desmontar (como remove() en Android)
    return () => {
      activo = false;
      unsubRecetas?.();
      unsubCompras?.();
    };
  }, []);

  function buscarPorId(id: string): Receta | undefined {
    return recetas.find((r) => r.id === id) || recetasApi.find((r) => r.id === id);
  }

  function actualizarRecetasLocal(siguiente: Receta[]) {
    setRecetas(siguiente);
    guardarRecetasLocales(siguiente);
  }

  function actualizarComprasLocal(siguiente: IngredienteCompra[]) {
    setListaCompras(siguiente);
    guardarListaCompras(siguiente);
  }

  function toggleFavorita(id: string) {
    const recetaExistente = recetas.find((r) => r.id === id);
    if (recetaExistente) {
      const nuevoEstado = !recetaExistente.esFavorita;
      const siguiente = recetas.map((r) =>
        r.id === id ? { ...r, esFavorita: nuevoEstado } : r
      );
      if (usandoFirebase) {
        setRecetas(siguiente);
        actualizarFavoritaFirestore(id, nuevoEstado).catch((e) =>
          console.warn('Error al actualizar favorita en Firestore:', e)
        );
      } else {
        actualizarRecetasLocal(siguiente);
      }
      return;
    }

    // Si viene de la API online y el usuario la marca como favorita, la guardamos
    const recetaOnline = recetasApi.find((r) => r.id === id);
    if (recetaOnline) {
      const importada: Receta = { ...recetaOnline, esFavorita: true, origen: 'local' };
      const siguiente = [importada, ...recetas];
      setRecetasApi((prev) => prev.map((r) => (r.id === id ? { ...r, esFavorita: true } : r)));
      if (usandoFirebase) {
        setRecetas(siguiente);
        guardarRecetaFirestore(importada).catch((e) =>
          console.warn('Error al guardar receta favorita en Firestore:', e)
        );
      } else {
        actualizarRecetasLocal(siguiente);
      }
    }
  }

  function agregarReceta(nueva: NuevaRecetaInput) {
    const creada: Receta = {
      ...nueva,
      id: `local-${Date.now()}`,
      valoracion: 4.8,
      numResenas: 1,
      esFavorita: false,
      origen: 'local',
    };
    const siguiente = [creada, ...recetas];
    if (usandoFirebase) {
      setRecetas(siguiente);
      guardarRecetaFirestore(creada).catch((e) =>
        console.warn('Error al añadir receta en Firestore:', e)
      );
    } else {
      actualizarRecetasLocal(siguiente);
    }
  }

  function importarRecetaApi(receta: Receta) {
    if (recetas.some((r) => r.id === receta.id)) {
      return;
    }
    const copiaLocal: Receta = { ...receta, origen: 'local' };
    const siguiente = [copiaLocal, ...recetas];
    if (usandoFirebase) {
      setRecetas(siguiente);
      guardarRecetaFirestore(copiaLocal).catch((e) =>
        console.warn('Error al importar receta en Firestore:', e)
      );
    } else {
      actualizarRecetasLocal(siguiente);
    }
  }

  function eliminarReceta(id: string) {
    const siguiente = recetas.filter((r) => r.id !== id);
    if (usandoFirebase) {
      setRecetas(siguiente);
      eliminarRecetaFirestore(id).catch((e) =>
        console.warn('Error al eliminar receta en Firestore:', e)
      );
    } else {
      actualizarRecetasLocal(siguiente);
    }
  }

  function anadirIngredienteCompra(nombre: string, cantidad = '') {
    const limpio = nombre.trim();
    if (!limpio) return;
    const nuevo: IngredienteCompra = {
      id: `comp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      nombre: limpio,
      cantidad: cantidad.trim(),
      comprado: false,
    };
    const siguiente = [nuevo, ...listaCompras];
    if (usandoFirebase) {
      setListaCompras(siguiente);
      guardarIngredienteCompraFirestore(nuevo).catch((e) =>
        console.warn('Error al añadir ingrediente en Firestore:', e)
      );
    } else {
      actualizarComprasLocal(siguiente);
    }
  }

  function anadirVariosACompras(items: IngredienteItem[]) {
    if (items.length === 0) return;
    const baseTime = Date.now();
    const nuevos: IngredienteCompra[] = items.map((item, idx) => ({
      id: `comp-${baseTime}-${idx}`,
      nombre: item.nombre,
      cantidad: item.cantidad,
      comprado: false,
    }));
    const siguiente = [...nuevos, ...listaCompras];
    if (usandoFirebase) {
      setListaCompras(siguiente);
      guardarVariosComprasFirestore(nuevos).catch((e) =>
        console.warn('Error al guardar ingredientes en Firestore:', e)
      );
    } else {
      actualizarComprasLocal(siguiente);
    }
  }

  function toggleIngredienteComprado(id: string) {
    const encontrado = listaCompras.find((item) => item.id === id);
    if (!encontrado) return;
    const nuevoComprado = !encontrado.comprado;
    const siguiente = listaCompras.map((item) =>
      item.id === id ? { ...item, comprado: nuevoComprado } : item
    );
    if (usandoFirebase) {
      setListaCompras(siguiente);
      actualizarCompradoFirestore(id, nuevoComprado).catch((e) =>
        console.warn('Error al actualizar ingrediente en Firestore:', e)
      );
    } else {
      actualizarComprasLocal(siguiente);
    }
  }

  function eliminarIngredienteCompra(id: string) {
    const siguiente = listaCompras.filter((item) => item.id !== id);
    if (usandoFirebase) {
      setListaCompras(siguiente);
      eliminarIngredienteCompraFirestore(id).catch((e) =>
        console.warn('Error al eliminar ingrediente en Firestore:', e)
      );
    } else {
      actualizarComprasLocal(siguiente);
    }
  }

  function limpiarComprados() {
    const idsAEliminar = listaCompras
      .filter((item) => item.comprado)
      .map((item) => item.id);
    const siguiente = listaCompras.filter((item) => !item.comprado);
    if (usandoFirebase) {
      setListaCompras(siguiente);
      limpiarCompradosFirestore(idsAEliminar).catch((e) =>
        console.warn('Error al limpiar comprados en Firestore:', e)
      );
    } else {
      actualizarComprasLocal(siguiente);
    }
  }

  function guardarResultadosApi(lista: Receta[]) {
    setRecetasApi(lista);
  }

  return (
    <ChefContext.Provider
      value={{
        recetas,
        recetasApi,
        listaCompras,
        cargando,
        usandoFirebase,
        buscarPorId,
        toggleFavorita,
        agregarReceta,
        importarRecetaApi,
        eliminarReceta,
        anadirIngredienteCompra,
        anadirVariosACompras,
        toggleIngredienteComprado,
        eliminarIngredienteCompra,
        limpiarComprados,
        guardarResultadosApi,
      }}
    >
      {children}
    </ChefContext.Provider>
  );
}

export function useChef(): ChefContextValue {
  const ctx = useContext(ChefContext);
  if (!ctx) {
    throw new Error('useChef debe usarse dentro de un ChefProvider');
  }
  return ctx;
}
