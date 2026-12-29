import { IngredienteItem, PasoItem, Receta } from '@/models/Receta';

interface MealDbMeal {
  idMeal: string;
  strMeal: string;
  strCategory?: string | null;
  strArea?: string | null;
  strInstructions?: string | null;
  strMealThumb?: string | null;
  [key: string]: string | null | undefined;
}

interface MealDbResponse {
  meals: MealDbMeal[] | null;
}

const FALLBACK_IMAGEN =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';

/**
 * Servicio REST con fetch() nativo contra la API pública gratuita TheMealDB.
 * Permite descubrir recetas reales online sin necesidad de API keys privadas.
 */
export async function buscarRecetasOnline(texto: string): Promise<Receta[]> {
  const query = texto.trim() || 'pasta';
  const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`;

  try {
    const respuesta = await fetch(url);
    if (!respuesta.ok) {
      return [];
    }

    const datos: MealDbResponse = await respuesta.json();
    if (!datos.meals) {
      return [];
    }

    return datos.meals.slice(0, 12).map(mapearMealAReceta);
  } catch {
    return [];
  }
}

function mapearMealAReceta(meal: MealDbMeal): Receta {
  const ingredientes: IngredienteItem[] = [];
  for (let i = 1; i <= 20; i++) {
    const nombre = meal[`strIngredient${i}`]?.trim();
    const cantidad = meal[`strMeasure${i}`]?.trim();
    if (nombre) {
      ingredientes.push({
        nombre,
        cantidad: cantidad || 'Al gusto',
      });
    }
  }

  const imagenPrincipal = meal.strMealThumb || FALLBACK_IMAGEN;
  const bloquesInstrucciones = (meal.strInstructions || '')
    .split(/\r?\n/)
    .map((linea) => linea.trim())
    .filter((linea) => linea.length > 8);

  const pasos: PasoItem[] =
    bloquesInstrucciones.length > 0
      ? bloquesInstrucciones.map((instruccion, index) => ({
          numero: index + 1,
          fase: `Paso ${index + 1}`,
          instruccion,
          imagenUrl: imagenPrincipal,
        }))
      : [
          {
            numero: 1,
            fase: 'Preparación general',
            instruccion: 'Sigue las indicaciones clásicas para elaborar este plato.',
            imagenUrl: imagenPrincipal,
          },
        ];

  return {
    id: `api-${meal.idMeal}`,
    titulo: meal.strMeal,
    tiempoMinutos: Math.min(60, Math.max(15, pasos.length * 6)),
    porciones: 2,
    nivel: pasos.length > 5 ? 'Medio' : 'Fácil',
    valoracion: 4.8,
    numResenas: 50 + (Number(meal.idMeal) % 150),
    esFavorita: false,
    imagenUrl: imagenPrincipal,
    ingredientes,
    pasos,
    origen: 'api',
  };
}
