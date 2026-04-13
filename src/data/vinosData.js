export const vinosData = [
  // --- ARANJUEZ ---
  {
    nombre: "Aranjuez Gran Vino Blanco",
    bodega: "Bodega Aranjuez",
    tipo: "Blanco",
    imagen: "https://www.vinosaranjuez.com/wp-content/uploads/2022/02/gran-vino.png",
    vinificacion: "Cosecha temprana a mano, fermentación a temperatura controlada, conservando los aromas frutados y esencia de la uva Moscatel.",
    descripcion: "Un blanco vibrante elaborado con uvas Moscatel de Alejandría. Refleja la frescura del Valle Central de Tarija.",
    detalles: {
      origen: "Santa Ana la Vieja y Santa Ana la Nueva, Tarija",
      cosecha: 2022,
      suelo: "Laminar, franco arcilloso/limoso",
      color: "Dorado pálido típico de la Moscatel",
      aroma: "Notas florales acompañadas de aromas cítricos",
      sabor: "Redondo y abocado, con un final suave y delicado",
      acompaña: "Combina con todo tipo de comidas, verduras y platos picantes"
    },
    precio: 55,
    moneda: "Bs",
    rating: 4.7,
    resenas: 120
  },
  {
    nombre: "Terruño Tinto",
    bodega: "Bodega Aranjuez",
    tipo: "Tinto",
    imagen: "https://www.vinosaranjuez.com/wp-content/uploads/2022/02/Terruno-tinto.png",
    vinificacion: "Cosecha manual, fermentación a temperatura controlada. Periodo corto de estacionamiento para resaltar la fruta.",
    descripcion: "El tinto de mesa por excelencia del tarijeño. Un vino equilibrado y fácil de beber.",
    detalles: {
      origen: "Valle central de Tarija",
      cosecha: 2022,
      suelo: "Laminar, franco arcilloso/limoso",
      color: "Rojo rubí con matices violáceos",
      aroma: "Abundantes aromas a frutos rojos, vainilla y especias",
      sabor: "Agradable y redondo, recuerda a la cereza y la ciruela",
      acompaña: "Asados, quesos, fiambres y platos típicos de la gastronomía boliviana"
    },
    precio: 50,
    moneda: "Bs",
    rating: 4.8,
    resenas: 340
  },
  {
    nombre: "Tannat Origen",
    bodega: "Bodega Aranjuez",
    tipo: "Tinto",
    imagen: "https://www.vinosaranjuez.com/wp-content/uploads/2022/02/tannat-origen.png",
    vinificacion: "Proveniente del primer viñedo de Tannat en Bolivia. Crianza de 12 meses en barricas nuevas de roble francés.",
    descripcion: "Vino de alta gama, elegante y premiado. La máxima expresión del Tannat boliviano.",
    detalles: {
      origen: "Santa Ana la Nueva, Tarija",
      cosecha: 2020,
      color: "Rojo granate intenso con tonos violáceos",
      aroma: "Moras negras, ciruelas, cacao y vainilla",
      sabor: "Taninos dulces y delicados, gran cuerpo y elegancia",
      acompaña: "Carnes rojas asadas, pastas y estofados de alta cocina"
    },
    precio: 160,
    moneda: "Bs",
    rating: 5.0,
    resenas: 85
  },

  // --- CASA REAL ---
  {
    nombre: "Gran Singani Etiqueta Negra",
    bodega: "Casa Real",
    tipo: "Singani",
    imagen: "https://www.singanicasareal.com/wp-content/uploads/2024/01/Casa-Real-Pagina-Web-Banner-710x1024-1.jpg",
    vinificacion: "Doble destilación en alambiques franceses. Método celosamente guardado desde 1925.",
    descripcion: "El destilado insignia de Bolivia. Elaborado 100% con uva Moscatel de Alejandría.",
    detalles: {
      estilo: "Traslúcido, brillante y acerado",
      aroma: "Finos aromas cítricos y florales",
      gusto: "Noble entrada en boca, untuoso al paladar",
      maridaje: "Puro o en coctelería de autor"
    },
    precio: 140,
    moneda: "Bs",
    rating: 4.9,
    resenas: 520
  },

  // --- KOHLBERG ---
  {
    nombre: "Kohlberg Tinto Clásico",
    bodega: "Bodegas Kohlberg",
    tipo: "Tinto",
    imagen: "https://kohlberg.com.bo/web/assets/site/coleccion/tinto-clasico.webp?v=1077759391",
    vinificacion: "Tradición familiar desde 1963. Fermentación tradicional en tanques de acero.",
    descripcion: "Un clásico de las mesas tarijeñas, conocido por su constancia y sabor tradicional.",
    detalles: {
      aroma: "Clavo, fresa y ciruela",
      color: "Rojo cereza",
      acompaña: "Comidas diarias, pastas y carnes ligeras"
    },
    precio: 45,
    moneda: "Bs",
    rating: 4.6,
    resenas: 210
  }
];

export const tiposVino = [
  { id: 'todos', label: 'Todos' },
  { id: 'tinto', label: 'Tintos' },
  { id: 'blanco', label: 'Blancos' },
  { id: 'rosado', label: 'Rosados' },
  { id: 'singani', label: 'Singanis' },
  { id: 'oporto', label: 'Oportos' },
];