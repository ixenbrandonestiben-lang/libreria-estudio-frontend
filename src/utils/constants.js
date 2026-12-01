/**
 * Constantes globales, rutas, catálogo de demostración y configuraciones de Librería Estudio.
 */

export const API_BASE_URL =
  (typeof window !== 'undefined' && window.__API_BASE_URL__) ||
  'https://libreria-estudio-backend-production.up.railway.app/api/v1';

export const RESERVATION_MINUTES = 15;
export const SEARCH_DEBOUNCE_MS = 300;
export const REQUEST_TIMEOUT_MS = 10000;

export const ROUTES = {
  home: 'index.html',
  catalog: 'src/pages/catalog.html',
  product: 'src/pages/product.html',
  listBuilder: 'src/pages/list-builder.html',
  checkout: 'src/pages/checkout.html',
  login: 'src/pages/login.html',
  register: 'src/pages/register.html',
  forgotPassword: 'src/pages/forgot-password.html',
  resetPassword: 'src/pages/reset-password.html',
  account: 'src/pages/account.html',
  admin: 'src/pages/admin.html',
  orders: 'src/pages/orders.html',
  help: 'src/pages/help.html',
  trackOrder: 'src/pages/track-order.html',
  terms: 'src/pages/terms.html',
  privacy: 'src/pages/privacy.html',
  cookiesPolicy: 'src/pages/cookies-policy.html',
};

/**
 * Resuelve rutas relativas de forma consistente tanto desde /index.html como desde /src/pages/*.html.
 */
export function getRootPrefix() {
  if (typeof window === 'undefined') return './';
  return window.location.pathname.includes('/src/pages/') ? '../../' : './';
}

export function resolvePageUrl(routeKey, queryParams = null) {
  const route = ROUTES[routeKey] || routeKey;
  const base = `${getRootPrefix()}${route}`;
  if (!queryParams) return base;
  const search = new URLSearchParams(queryParams).toString();
  return search ? `${base}?${search}` : base;
}

export function resolveAssetUrl(assetPath) {
  const raw = String(assetPath ?? '').trim();
  if (!raw) {
    return `${getRootPrefix()}src/assets/images/products/cuaderno.svg`;
  }
  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }
  const clean = raw.replace(/^\/+/, '');
  if (clean.startsWith('assets/')) {
    return `${getRootPrefix()}src/${clean}`;
  }
  return `${getRootPrefix()}${clean}`;
}

export const CATEGORIES = [
  {
    id: 'cuadernos',
    name: 'Cuadernos y Libretas',
    description: 'Profesionales, franceses, cuadro chico/grande y hojas de 90-120 g/m².',
    image: 'src/assets/images/products/cuaderno.svg',
    count: 42,
  },
  {
    id: 'escritura',
    name: 'Escritura y Trazado',
    description: 'Bolígrafos de gel, plumas fuente, lápices de grafito y marcatextos.',
    image: 'src/assets/images/products/escritura.svg',
    count: 68,
  },
  {
    id: 'arte',
    name: 'Arte y Dibujo Técnico',
    description: 'Acuarelas, colores profesionales, juegos de geometría y compases.',
    image: 'src/assets/images/products/arte.svg',
    count: 35,
  },
  {
    id: 'mochilas',
    name: 'Mochilas y Estuches',
    description: 'Mochilas ergonómicas escolares, lapiceras y organizadores.',
    image: 'src/assets/images/products/mochila.svg',
    count: 24,
  },
  {
    id: 'tecnologia',
    name: 'Tecnología Escolar',
    description: 'Calculadoras científicas, memorias USB y lámparas de escritorio.',
    image: 'src/assets/images/products/tecnologia.svg',
    count: 19,
  },
  {
    id: 'listas',
    name: 'Paquetes Escolares',
    description: 'Kits armados por grado escolar listos para entregar en casa.',
    image: 'src/assets/images/products/lista.svg',
    count: 12,
  },
];

export const COOKIE_CATEGORIES = [
  {
    id: 'essential',
    title: 'Cookies esenciales',
    description: 'Necesarias para el carrito persistente, reserva de inventario y sesión segura.',
    required: true,
  },
  {
    id: 'preferences',
    title: 'Preferencias y personalización',
    description: 'Recuerdan tu nivel escolar favorito, filtros recientes y dirección predeterminada.',
    required: false,
  },
  {
    id: 'analytics',
    title: 'Analítica de uso',
    description: 'Nos ayudan a mejorar el buscador de útiles y tiempos de carga sin identificarte.',
    required: false,
  },
  {
    id: 'marketing',
    title: 'Promociones escolares',
    description: 'Permiten mostrarte descuentos de temporada escolar y combos relevantes.',
    required: false,
  },
];

export const CATALOG_PRODUCTS = [
  {
    id: 'real-cua-norma-360',
    sku: 'NRM-360-100-CC',
    name: 'Cuaderno Profesional Norma Color 360 100 Hojas Cuadro Chico',
    brand: 'Norma',
    category: 'cuadernos',
    level: 'Secundaria / Preparatoria',
    price: 89.0,
    stock: 95,
    image: 'src/assets/images/products/cuaderno.svg',
    specs: {
      gramaje: '75 g/m²',
      formato: 'Profesional (20 x 26.2 cm)',
      rayado: 'Cuadro chico 5 mm',
      encuadernado: 'Pasta dura espiral doble O',
    },
    description:
      'Cuaderno profesional Norma Color 360 con pasta dura cosida/espiral doble, hojas de alta blancura y separadores.',
    featured: true,
  },
  {
    id: 'real-cua-scribe-100',
    sku: 'SCR-CLA-100-RY',
    name: 'Cuaderno Profesional Scribe Clásico 100 Hojas Raya',
    brand: 'Scribe',
    category: 'cuadernos',
    level: 'Primaria / Secundaria',
    price: 48.0,
    stock: 140,
    image: 'src/assets/images/products/cuaderno.svg',
    specs: {
      gramaje: '70 g/m² FSC',
      formato: 'Profesional',
      rayado: 'Raya institucional',
      encuadernado: 'Espiral metálico doble',
    },
    description:
      'El clásico de las listas escolares: hojas con certificación forestal FSC y espiral reforzado para todo el ciclo.',
    featured: true,
  },
  {
    id: 'real-cua-bullet-90g',
    sku: 'NRM-BJL-090-PT',
    name: 'Libreta Bullet Journal Pasta Dura 100 Hojas Puntos 90 g/m²',
    brand: 'Norma',
    category: 'cuadernos',
    level: 'Preparatoria / Universidad',
    price: 149.0,
    stock: 42,
    image: 'src/assets/images/products/cuaderno.svg',
    specs: {
      gramaje: '90 g/m²',
      formato: 'A5 (14.8 x 21 cm)',
      rayado: 'Punteado 5 mm',
      extras: 'Banda elástica y separador',
    },
    description:
      'Papel de alto gramaje (90 g/m²) que soporta marcatextos y plumones de lettering sin traspasar la hoja.',
    featured: false,
  },
  {
    id: 'real-cua-resma-500',
    sku: 'SCR-BND-500-75',
    name: 'Resma Papel Bond Scribe Carta 75 g/m² Paquete 500 Hojas',
    brand: 'Scribe',
    category: 'cuadernos',
    level: 'Todos los niveles',
    price: 119.0,
    stock: 75,
    image: 'src/assets/images/products/cuaderno.svg',
    specs: {
      gramaje: '75 g/m²',
      formato: 'Carta (21.6 x 27.9 cm)',
      contenido: '500 hojas blancas',
    },
    description:
      'Papel multipropósito ultra blanco libre de ácido ideal para impresión de tareas, guías y trabajos escolares.',
    featured: false,
  },
  {
    id: 'real-esc-bic-cristal12',
    sku: 'BIC-CRI-12-AZU',
    name: 'Caja 12 Bolígrafos BIC Cristal Dura+ Punto Mediano 1.0 mm Azul',
    brand: 'BIC',
    category: 'escritura',
    level: 'Todos los niveles',
    price: 85.0,
    stock: 110,
    image: 'src/assets/images/products/escritura.svg',
    specs: {
      punta: '1.0 mm mediana',
      rendimiento: 'Más de 2 km de escritura',
      contenido: 'Caja con 12 piezas azul',
    },
    description:
      'Bolígrafo clásico de mayor rendimiento en papelerías escolares, con cuerpo hexagonal transparente y tapa ventilada.',
    featured: true,
  },
  {
    id: 'real-esc-pilot-g2',
    sku: 'PIL-G2-07-3PK',
    name: 'Set 3 Bolígrafos Pilot G2 Retráctil Tinta Gel 0.7 mm',
    brand: 'Pilot',
    category: 'escritura',
    level: 'Secundaria / Universidad',
    price: 129.0,
    stock: 58,
    image: 'src/assets/images/products/escritura.svg',
    specs: {
      punta: '0.7 mm fina',
      tinta: 'Gel secado rápido',
      contenido: 'Negro, Azul y Rojo',
    },
    description:
      'Escritura fluida sin manchas con grip ergonómico de caucho pensado para jornadas largas de apuntes.',
    featured: true,
  },
  {
    id: 'real-esc-stabilo-boss6',
    sku: 'STB-BOS-06-PST',
    name: 'Estuche 6 Marcatextos Stabilo Boss Original Pastel',
    brand: 'Stabilo',
    category: 'escritura',
    level: 'Secundaria / Universidad',
    price: 179.0,
    stock: 48,
    image: 'src/assets/images/products/escritura.svg',
    specs: {
      punta: 'Biselada 2 a 5 mm',
      tecnologia: 'Anti-secado hasta 4 horas',
      contenido: '6 tonos pastel',
    },
    description:
      'Resaltadores líderes en organización de apuntes estéticos con tinta base agua de tonos suaves.',
    featured: true,
  },
  {
    id: 'real-esc-dixon-hb12',
    sku: 'DIX-TIC-HB2-12',
    name: 'Caja 12 Lápices de Grafito Dixon Ticonderoga HB #2',
    brand: 'Dixon',
    category: 'escritura',
    level: 'Primaria / Secundaria',
    price: 68.0,
    stock: 90,
    image: 'src/assets/images/products/escritura.svg',
    specs: {
      dureza: 'HB (#2)',
      madera: 'Cedro fácil de afilar',
      borrador: 'Libre de látex',
    },
    description:
      'Lápices escolares con grafito suave y resistente a quiebres, recomendados en listas oficiales de educación básica.',
    featured: false,
  },
  {
    id: 'real-art-prismacolor-24',
    sku: 'PRI-JUN-24-COL',
    name: 'Lápices de Colores Prismacolor Junior Caja con 24 Piezas',
    brand: 'Prismacolor',
    category: 'arte',
    level: 'Primaria / Secundaria',
    price: 195.0,
    stock: 44,
    image: 'src/assets/images/products/arte.svg',
    specs: {
      mina: '4.0 mm gruesa resistente',
      pigmento: 'Alta intensidad mezclable',
      presentacion: 'Caja 24 piezas largas',
    },
    description:
      'Colores intensos de trazo suave y alta resistencia a caídas para proyectos escolares y láminas de arte.',
    featured: true,
  },
  {
    id: 'real-art-crayola-20',
    sku: 'CRY-SUP-20-LAV',
    name: 'Plumones Lavables Crayola SuperTips Estuche con 20 Piezas',
    brand: 'Crayola',
    category: 'arte',
    level: 'Primaria / Secundaria',
    price: 139.0,
    stock: 52,
    image: 'src/assets/images/products/arte.svg',
    specs: {
      punta: 'Cónica (trazo fino y grueso)',
      tinta: 'Lavable no tóxica',
      contenido: '20 colores surtidos',
    },
    description:
      'Favoritos para apuntes, títulos de lettering y tareas creativas gracias a su punta cónica versátil y tinta lavable.',
    featured: false,
  },
  {
    id: 'real-art-maped-geo',
    sku: 'MAP-TFX-GEO-4P',
    name: "Juego de Geometría Maped Twist'n Flex Irrompible 4 Piezas",
    brand: 'Maped',
    category: 'arte',
    level: 'Primaria / Secundaria',
    price: 89.0,
    stock: 68,
    image: 'src/assets/images/products/arte.svg',
    specs: {
      material: 'Polímero flexible sin ftalatos',
      incluye: 'Regla 30 cm, escuadras 45°/60°, transportador 180°',
    },
    description:
      'Juego geométrico flexible que resiste dobleces dentro de la mochila escolar sin perder su graduación.',
    featured: false,
  },
  {
    id: 'real-tec-casio-991cw',
    sku: 'CAS-FX991LA-CW',
    name: 'Calculadora Científica Casio fx-991LA CW ClassWiz',
    brand: 'Casio',
    category: 'tecnologia',
    level: 'Preparatoria / Universidad',
    price: 549.0,
    stock: 26,
    image: 'src/assets/images/products/tecnologia.svg',
    specs: {
      funciones: '540+ funciones científicas',
      alimentacion: 'Solar + Batería',
      pantalla: 'Natural de alta resolución (español)',
    },
    description:
      'Modelo vigente ClassWiz para bachillerato e ingeniería: matrices, integrales, estadística y ecuaciones.',
    featured: true,
  },
  {
    id: 'real-tec-casio-82ms',
    sku: 'CAS-FX82MS-2ED',
    name: 'Calculadora Científica Casio fx-82MS 2da Edición',
    brand: 'Casio',
    category: 'tecnologia',
    level: 'Secundaria',
    price: 329.0,
    stock: 38,
    image: 'src/assets/images/products/tecnologia.svg',
    specs: {
      funciones: '240 funciones científicas',
      pantalla: '2 líneas de lectura clara',
      uso: 'Aprobada para exámenes escolares',
    },
    description:
      'La calculadora más solicitada en secundaria por su durabilidad, teclado ergonómico y precisión.',
    featured: false,
  },
  {
    id: 'real-lib-baldor-4ed',
    sku: 'PAT-LIB-BALDOR4',
    name: 'Álgebra de Aurelio Baldor 4ta Edición con Acceso Digital',
    brand: 'Grupo Editorial Patria',
    category: 'cuadernos',
    level: 'Secundaria / Preparatoria',
    price: 449.0,
    stock: 24,
    image: 'src/assets/images/products/cuaderno.svg',
    specs: {
      isbn: '9786075502090',
      edicion: '4ta Edición + Plataforma Digital',
      editorial: 'Grupo Editorial Patria',
    },
    description:
      'Referente académico en matemáticas con ejercicios resueltos, problemas graduados y recursos digitales híbridos.',
    featured: false,
  },
  {
    id: 'real-moc-totto-24l',
    sku: 'TOT-MOC-ERG-24L',
    name: 'Mochila Escolar Totto Ergonómica Porta-Laptop 15.6" 24L',
    brand: 'Totto',
    category: 'mochilas',
    level: 'Todos los niveles',
    price: 849.0,
    stock: 18,
    image: 'src/assets/images/products/mochila.svg',
    specs: {
      capacidad: '24 Litros',
      compartimento: 'Acolchado para laptop 15.6"',
      material: 'Lona repelente al agua',
    },
    description:
      'Diseño ergonómico con espaldar transpirable y correas en S para distribuir el peso de libros y cuadernos.',
    featured: false,
  },
  {
    id: 'real-kit-sep-primaria',
    sku: 'LES-KIT-PRI-2026',
    name: 'Paquete Lista Escolar Primaria Completa SEP (12 Artículos)',
    brand: 'Librería Estudio',
    category: 'listas',
    level: 'Primaria',
    price: 489.0,
    stock: 22,
    image: 'src/assets/images/products/lista.svg',
    specs: {
      contenido: '4 cuadernos, 12 lápices Dixon, 24 colores Prismacolor, geometría Maped',
      ahorro: '15% descuento sobre compra individual',
    },
    description:
      'Paquete armado con marcas reales de alta durabilidad siguiendo la lista sugerida de educación básica.',
    featured: true,
  },
];

// Alias mantenido por compatibilidad con módulos y pruebas existentes
export const DEMO_PRODUCTS = CATALOG_PRODUCTS;

export const GRADE_TEMPLATES = {
  primaria: [
    { query: 'Cuaderno profesional Scribe', productId: 'real-cua-scribe-100', qty: 4 },
    { query: 'Lápices de grafito Dixon HB', productId: 'real-esc-dixon-hb12', qty: 1 },
    { query: 'Lápices de colores Prismacolor 24', productId: 'real-art-prismacolor-24', qty: 1 },
    { query: 'Juego de geometría Maped', productId: 'real-art-maped-geo', qty: 1 },
  ],
  secundaria: [
    { query: 'Cuaderno Norma cuadro chico', productId: 'real-cua-norma-360', qty: 6 },
    { query: 'Bolígrafos BIC Cristal', productId: 'real-esc-bic-cristal12', qty: 1 },
    { query: 'Marcatextos Stabilo pastel', productId: 'real-esc-stabilo-boss6', qty: 1 },
    { query: 'Calculadora Casio fx-82MS', productId: 'real-tec-casio-82ms', qty: 1 },
    { query: 'Juego de geometría Maped', productId: 'real-art-maped-geo', qty: 1 },
  ],
  preparatoria: [
    { query: 'Cuaderno Norma Color 360', productId: 'real-cua-norma-360', qty: 5 },
    { query: 'Calculadora Casio fx-991LA CW', productId: 'real-tec-casio-991cw', qty: 1 },
    { query: 'Bolígrafos Pilot G2 gel 0.7 mm', productId: 'real-esc-pilot-g2', qty: 1 },
    { query: 'Marcatextos Stabilo Boss', productId: 'real-esc-stabilo-boss6', qty: 1 },
    { query: 'Álgebra de Baldor 4ta Edición', productId: 'real-lib-baldor-4ed', qty: 1 },
  ],
};

export const FAQS = [
  {
    id: 'faq-1',
    question: '¿Cómo funciona el Cotizador de Listas Escolares?',
    answer:
      'Pega tu lista de útiles o elige un grado escolar. Nuestro cotizador busca los artículos disponibles, te permite ajustar cantidades o elegir alternativas y los agrega al carrito en un solo clic.',
  },
  {
    id: 'faq-2',
    question: '¿Cuánto tiempo se reserva el inventario en mi carrito?',
    answer:
      'Tu carrito reserva el stock durante 15 minutos mientras completas tu compra. Verás un temporizador en el cajón del carrito y en el checkout.',
  },
  {
    id: 'faq-3',
    question: '¿Emiten factura electrónica para escuelas o padres de familia?',
    answer:
      'Sí. Durante el checkout puedes marcar la opción de facturación o solicitarla desde Mis Pedidos con tu número de orden.',
  },
  {
    id: 'faq-4',
    question: '¿Cuál es el tiempo de entrega en temporada escolar?',
    answer:
      'Envíos estándar de 24 a 48 horas hábiles en zona metropolitana y de 3 a 5 días hábiles al resto del país.',
  },
];
