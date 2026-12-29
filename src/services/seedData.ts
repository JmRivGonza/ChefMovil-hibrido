import { IngredienteCompra, Receta } from '@/models/Receta';

/**
 * Datos iniciales (Seed Data) trasladados desde AppDatabase.kt (UT2)
 * para que la app muestre las recetas de los mockups UT1 desde el primer arranque.
 */
export const RECETAS_INICIALES: Receta[] = [
  {
    id: '1',
    titulo: 'Bife de Res a la Mantequilla',
    tiempoMinutos: 20,
    porciones: 2,
    nivel: 'Medio',
    valoracion: 4.9,
    numResenas: 120,
    esFavorita: true,
    imagenUrl:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Filetes de bistec de res grueso', cantidad: '2 un.' },
      { nombre: 'Mantequilla sin sal', cantidad: '2 cucharadas' },
      { nombre: 'Ajo machacado', cantidad: '3 dientes' },
      { nombre: 'Tomillo fresco', cantidad: '3 ramitas' },
      { nombre: 'Aceite de oliva virgen extra', cantidad: '1 cucharada' },
      { nombre: 'Sal marina gruesa y pimienta', cantidad: 'Al gusto' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Atemperado y Salpimentado',
        instruccion:
          'Saca los filetes de la nevera 30 minutos antes. Sécalos muy bien con papel de cocina y condimenta generosamente ambos lados con sal marina gruesa y pimienta negra recién molida.',
        imagenUrl:
          'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Preparación de la Sartén',
        instruccion:
          'Agrega la mantequilla, los dientes de ajo machacados y las ramitas de tomillo fresco directamente sobre la sartén caliente.',
        imagenUrl:
          'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Sellado de la Carne',
        instruccion:
          'Coloca los filetes en la sartén bien caliente sin moverlos durante 3 a 4 minutos para lograr una costra dorada perfecta y caramelizada.',
        imagenUrl:
          'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Basteado Aromático',
        instruccion:
          'Voltea los filetes. Inclina la sartén ligeramente y con una cuchara grande baña constantemente la carne con la mantequilla espumosa aromatizada.',
        imagenUrl:
          'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 5,
        fase: 'Punto de Cocción y Reposo',
        instruccion:
          'Cocina por 2 a 3 minutos más según el término deseado. Retira los filetes a una tabla y déjalos reposar 5 minutos para que los jugos se redistribuyan.',
        imagenUrl:
          'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 6,
        fase: 'Emplatado Final',
        instruccion:
          'Corta en rebanadas gruesas contra la fibra, decora con una ramita de tomillo fresco y rocía un hilo de los jugos de cocción.',
        imagenUrl:
          'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: '2',
    titulo: 'Tacos al Pastor Caseros',
    tiempoMinutos: 45,
    porciones: 4,
    nivel: 'Fácil',
    valoracion: 4.8,
    numResenas: 85,
    esFavorita: true,
    imagenUrl:
      'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Carne de cerdo en filetes finos', cantidad: '500g' },
      { nombre: 'Pasta de achiote', cantidad: '50g' },
      { nombre: 'Jugo de piña natural', cantidad: '1/2 taza' },
      { nombre: 'Piña fresca en trozos', cantidad: '1 taza' },
      { nombre: 'Cebolla blanca picada', cantidad: '1 un.' },
      { nombre: 'Cilantro fresco picado', cantidad: '1 manojo' },
      { nombre: 'Tortillas de maíz', cantidad: '12 un.' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Marinado tradicional',
        instruccion:
          'Licúa el achiote con el jugo de piña, vinagre, ajo y orégano. Marina los filetes de cerdo en esta mezcla durante al menos 20 minutos.',
        imagenUrl:
          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Cocción de la carne',
        instruccion:
          'Cocina los filetes marinados en una sartén bien caliente hasta que queden dorados y ligeramente crujientes en las orillas.',
        imagenUrl:
          'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Asado de la piña',
        instruccion:
          'En la misma sartén, asa los trozos de piña fresca hasta que caramelicen ligeramente.',
        imagenUrl:
          'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Armado y servicio',
        instruccion:
          'Pica la carne finamente. Calienta las tortillas y sirve abundante carne con trocitos de piña asada, cebolla picada y cilantro fresco.',
        imagenUrl:
          'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: '3',
    titulo: 'Risotto de Champiñones',
    tiempoMinutos: 35,
    porciones: 2,
    nivel: 'Medio',
    valoracion: 4.7,
    numResenas: 95,
    esFavorita: false,
    imagenUrl:
      'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Arroz Carnaroli o Arborio', cantidad: '200g' },
      { nombre: 'Champiñones y setas laminadas', cantidad: '250g' },
      { nombre: 'Caldo de verduras caliente', cantidad: '750ml' },
      { nombre: 'Queso parmesano rallado', cantidad: '50g' },
      { nombre: 'Vino blanco seco', cantidad: '1/2 copa' },
      { nombre: 'Mantequilla', cantidad: '30g' },
      { nombre: 'Cebolla picada fina', cantidad: '1/2 un.' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Salteado de setas',
        instruccion:
          'Saltea los champiñones laminados con mantequilla hasta dorar. Reserva un poco para el toque decorativo.',
        imagenUrl:
          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Nacarado del grano',
        instruccion:
          'En una cazuela rehoga la cebolla, agrega el arroz y tuéstalo 2 minutos hasta que luzca perlado y transparente.',
        imagenUrl:
          'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Cocción gradual',
        instruccion:
          'Vierte el vino blanco y evapora el alcohol. Agrega el caldo caliente poco a poco removiendo constantemente hasta alcanzar el punto al dente.',
        imagenUrl:
          'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Mantecatura',
        instruccion:
          'Retira del fuego e incorpora mantequilla fría y abundante parmesano. Remueve enérgicamente para obtener máxima cremosidad.',
        imagenUrl:
          'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: '4',
    titulo: 'Lasaña de Carne Tradicional',
    tiempoMinutos: 45,
    porciones: 6,
    nivel: 'Medio',
    valoracion: 4.8,
    numResenas: 150,
    esFavorita: false,
    imagenUrl:
      'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Láminas de pasta para lasaña', cantidad: '12 un.' },
      { nombre: 'Carne picada mixta', cantidad: '500g' },
      { nombre: 'Salsa boloñesa con tomate', cantidad: '400g' },
      { nombre: 'Salsa bechamel cremosa', cantidad: '400ml' },
      { nombre: 'Queso mozzarella rallado', cantidad: '200g' },
      { nombre: 'Queso parmesano rallado', cantidad: '50g' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Preparación del relleno',
        instruccion:
          'Sofríe la carne con sal y pimienta. Añade la salsa de tomate boloñesa y deja reducir a fuego lento durante 10 minutos.',
        imagenUrl:
          'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Montaje por capas',
        instruccion:
          'En una fuente refractaria alterna capas de bechamel, láminas de pasta cocida, carne boloñesa y mozzarella rallada.',
        imagenUrl:
          'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Cubierta gratinada',
        instruccion:
          'Termina con una capa generosa de bechamel, mozzarella y abundante queso parmesano espolvoreado en toda la superficie.',
        imagenUrl:
          'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Horneado perfecto',
        instruccion:
          'Hornea a 180°C durante 25 minutos y dale un toque de gratinador a máxima potencia durante 5 minutos hasta dorar.',
        imagenUrl:
          'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: '5',
    titulo: 'Salmón con Costra de Hierbas',
    tiempoMinutos: 20,
    porciones: 2,
    nivel: 'Fácil',
    valoracion: 4.9,
    numResenas: 64,
    esFavorita: true,
    imagenUrl:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Lomos de salmón fresco', cantidad: '2 un.' },
      { nombre: 'Hierbas frescas (eneldo, perejil)', cantidad: '3 cucharadas' },
      { nombre: 'Pan rallado o panko crujiente', cantidad: '2 cucharadas' },
      { nombre: 'Mostaza de Dijon', cantidad: '1 cucharada' },
      { nombre: 'Aceite de oliva virgen extra', cantidad: '1 cucharada' },
      { nombre: 'Rodajas de limón para servir', cantidad: '2 un.' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Mezcla de la costra',
        instruccion:
          'Mezcla en un tazón el panko, las hierbas finamente picadas, una cucharada de aceite de oliva, sal y pimienta recién molida.',
        imagenUrl:
          'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Pincelado del lomo',
        instruccion:
          'Coloca los lomos de salmón en una bandeja apta para horno y unta una fina capa de mostaza de Dijon en la parte superior.',
        imagenUrl:
          'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Fijación del rebozado',
        instruccion:
          'Presiona la mezcla de hierbas y panko sobre la superficie untada con mostaza para que quede bien adherida.',
        imagenUrl:
          'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Horneado',
        instruccion:
          'Hornea a 200°C durante 12 a 14 minutos hasta que el pescado esté jugoso y la costra crocante. Sirve con rodajas de limón.',
        imagenUrl:
          'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: '6',
    titulo: 'Pizza Margarita Napolitana Artesanal',
    tiempoMinutos: 15,
    porciones: 3,
    nivel: 'Fácil',
    valoracion: 4.9,
    numResenas: 210,
    esFavorita: true,
    imagenUrl:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Masa de pizza fermentada', cantidad: '300g' },
      { nombre: 'Salsa de tomate San Marzano', cantidad: '100g' },
      { nombre: 'Queso Mozzarella di Bufala', cantidad: '150g' },
      { nombre: 'Hojas de albahaca fresca', cantidad: '8 un.' },
      { nombre: 'Aceite de oliva virgen extra', cantidad: '1 cucharada' },
      { nombre: 'Sal marina fina', cantidad: '1 pizca' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Estirado artesanal',
        instruccion:
          'Extiende la masa sobre una superficie con sémola usando las yemas de los dedos desde el centro hacia afuera, respetando el borde.',
        imagenUrl:
          'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Base de tomate y queso',
        instruccion:
          'Distribuye la salsa de tomate triturado en círculos con una cuchara y añade trozos de mozzarella de búfala escurrida.',
        imagenUrl:
          'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Horneado a máxima temperatura',
        instruccion:
          'Hornea sobre piedra precalentada a 250°C o máxima potencia durante 8 a 10 minutos hasta que el borde esté inflado y dorado.',
        imagenUrl:
          'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Toque fresco de albahaca',
        instruccion:
          'Al sacar del horno, decora de inmediato con hojas de albahaca fresca y un hilo de aceite de oliva virgen extra.',
        imagenUrl:
          'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: '7',
    titulo: 'Paella Marinera Tradicional',
    tiempoMinutos: 45,
    porciones: 4,
    nivel: 'Medio',
    valoracion: 4.9,
    numResenas: 280,
    esFavorita: true,
    imagenUrl:
      'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Arroz Bomba', cantidad: '350g' },
      { nombre: 'Caldo de marisco casero caliente', cantidad: '1L' },
      { nombre: 'Gambas rojas y langostinos', cantidad: '8 un.' },
      { nombre: 'Mejillones frescos limpios', cantidad: '10 un.' },
      { nombre: 'Calamar cortado en anillas', cantidad: '200g' },
      { nombre: 'Hebras de azafrán natural', cantidad: '1 cucharadita' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Sellado del marisco',
        instruccion:
          'En la paella con aceite de oliva, marca las gambas durante 1 minuto por lado y reserva para el final.',
        imagenUrl:
          'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Sofrito marinero',
        instruccion:
          'Sofríe el calamar con el tomate rallado, el pimentón y el azafrán tostado hasta que los aromas se concentren.',
        imagenUrl:
          'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Nacarado del arroz y caldo',
        instruccion:
          'Añade el arroz bomba, sofríe 2 minutos y vierte el caldo hirviendo. Distribuye uniformemente sin volver a remover.',
        imagenUrl:
          'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Cocción y socarrat',
        instruccion:
          'Cocina 10 min a fuego vivo y 8 min a fuego suave. Coloca las gambas y mejillones y dale 2 min fuertes para el socarrat.',
        imagenUrl:
          'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
  {
    id: '8',
    titulo: 'Tiramisú Clásico Italiano',
    tiempoMinutos: 25,
    porciones: 6,
    nivel: 'Fácil',
    valoracion: 5.0,
    numResenas: 410,
    esFavorita: true,
    imagenUrl:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=80',
    origen: 'local',
    ingredientes: [
      { nombre: 'Bizcochos Savoiardi (soletilla)', cantidad: '24 un.' },
      { nombre: 'Queso Mascarpone italiano', cantidad: '500g' },
      { nombre: 'Huevos frescos (separados)', cantidad: '4 un.' },
      { nombre: 'Café espresso recién preparado', cantidad: '250ml' },
      { nombre: 'Azúcar glas', cantidad: '100g' },
      { nombre: 'Cacao puro amargo en polvo', cantidad: '3 cucharadas' },
    ],
    pasos: [
      {
        numero: 1,
        fase: 'Crema de mascarpone',
        instruccion:
          'Bate las yemas con el azúcar hasta blanquear. Añade el mascarpone y bate hasta obtener una textura suave y sedosa.',
        imagenUrl:
          'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 2,
        fase: 'Montado a punto de nieve',
        instruccion:
          'Monta las claras a punto de nieve firme e incorpóralas a la crema de mascarpone con movimientos envolventes.',
        imagenUrl:
          'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 3,
        fase: 'Capas de bizcocho y café',
        instruccion:
          'Sumerge brevemente cada bizcocho en el café frío y coloca una capa uniforme en la base de la fuente.',
        imagenUrl:
          'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
      },
      {
        numero: 4,
        fase: 'Refrigerado y cacao',
        instruccion:
          'Cubre con crema, repite con otra capa de bizcocho, refrigera mínimo 4 horas y espolvorea cacao antes de servir.',
        imagenUrl:
          'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
      },
    ],
  },
];

export const COMPRAS_INICIALES: IngredienteCompra[] = [
  { id: 'c1', nombre: 'Mantequilla sin sal', cantidad: '2 cucharadas', comprado: false },
  { id: 'c2', nombre: 'Tomillo fresco', cantidad: '3 ramitas', comprado: true },
  { id: 'c3', nombre: 'Queso Mozzarella di Bufala', cantidad: '150g', comprado: false },
  { id: 'c4', nombre: 'Bizcochos Savoiardi', cantidad: '24 un.', comprado: true },
  { id: 'c5', nombre: 'Ajo machacado', cantidad: '3 dientes', comprado: false },
];
