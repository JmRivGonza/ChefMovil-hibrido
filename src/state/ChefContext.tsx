import React, { createContext, useContext, useEffect, useState } from 'react';
import { IngredienteCompra, IngredienteItem, Receta } from '@/models/Receta';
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
 * Cumple el mismo papel que ChefViewModel + RecetaRepository en la app nativa (UT2),
 * manteniendo las pantallas desacopladas de AsyncStorage.
 */
export function ChefProvider({ children }: { children: React.ReactNode }) {
  const [recetas, setRecetas] = useState<Receta[]>([]);
  const [recetasApi, setRecetasApi] = useState<Receta[]>([]);
  const [listaCompras, setListaCompras] = useState<IngredienteCompra[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function inicializarDatos() {
      const [recetasGuardadas, comprasGuardadas] = await Promise.all([
        cargarRecetasLocales(),
        cargarListaCompras(),
      ]);
      setRecetas(recetasGuardadas);
      setListaCompras(comprasGuardadas);
      setCargando(false);
    }
    inicializarDatos();
  }, []);

  function buscarPorId(id: string): Receta | undefined {
    return recetas.find((r) => r.id === id) || recetasApi.find((r) => r.id === id);
  }

  function actualizarRecetasYGuardar(siguiente: Receta[]) {
    setRecetas(siguiente);
    guardarRecetasLocales(siguiente);
  }

  function actualizarComprasYGuardar(siguiente: IngredienteCompra[]) {
    setListaCompras(siguiente);
    guardarListaCompras(siguiente);
  }

  function toggleFavorita(id: string) {
    const existeLocal = recetas.some((r) => r.id === id);
    if (existeLocal) {
      const siguiente = recetas.map((r) =>
        r.id === id ? { ...r, esFavorita: !r.esFavorita } : r
      );
      actualizarRecetasYGuardar(siguiente);
      return;
    }

    // Si viene de la API online y el usuario la marca como favorita, la guardamos localmente
    const recetaOnline = recetasApi.find((r) => r.id === id);
    if (recetaOnline) {
      const importada: Receta = { ...recetaOnline, esFavorita: true, origen: 'local' };
      actualizarRecetasYGuardar([importada, ...recetas]);
      setRecetasApi((prev) => prev.map((r) => (r.id === id ? { ...r, esFavorita: true } : r)));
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
    actualizarRecetasYGuardar([creada, ...recetas]);
  }

  function importarRecetaApi(receta: Receta) {
    if (recetas.some((r) => r.id === receta.id)) {
      return;
    }
    const copiaLocal: Receta = { ...receta, origen: 'local' };
    actualizarRecetasYGuardar([copiaLocal, ...recetas]);
  }

  function eliminarReceta(id: string) {
    const siguiente = recetas.filter((r) => r.id !== id);
    actualizarRecetasYGuardar(siguiente);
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
    actualizarComprasYGuardar([nuevo, ...listaCompras]);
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
    actualizarComprasYGuardar([...nuevos, ...listaCompras]);
  }

  function toggleIngredienteComprado(id: string) {
    const siguiente = listaCompras.map((item) =>
      item.id === id ? { ...item, comprado: !item.comprado } : item
    );
    actualizarComprasYGuardar(siguiente);
  }

  function eliminarIngredienteCompra(id: string) {
    const siguiente = listaCompras.filter((item) => item.id !== id);
    actualizarComprasYGuardar(siguiente);
  }

  function limpiarComprados() {
    const siguiente = listaCompras.filter((item) => !item.comprado);
    actualizarComprasYGuardar(siguiente);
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
