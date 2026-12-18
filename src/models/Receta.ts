/**
 * Modelos de datos TypeScript equivalentes a las entidades y modelos de Room (UT2).
 */

export interface IngredienteItem {
  nombre: string;
  cantidad: string;
}

export interface PasoItem {
  numero: number;
  fase: string;
  instruccion: string;
  imagenUrl: string;
}

export type NivelDificultad = 'Fácil' | 'Medio' | 'Difícil';

export interface Receta {
  id: string;
  titulo: string;
  tiempoMinutos: number;
  porciones: number;
  nivel: NivelDificultad;
  valoracion: number;
  numResenas: number;
  esFavorita: boolean;
  imagenUrl: string;
  ingredientes: IngredienteItem[];
  pasos: PasoItem[];
  origen?: 'local' | 'api';
}

export interface IngredienteCompra {
  id: string;
  nombre: string;
  cantidad: string;
  comprado: boolean;
}
