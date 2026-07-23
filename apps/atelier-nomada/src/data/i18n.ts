export type Lang = 'es' | 'en';

export type UI = {
  atelier: string;
  nomada: string;
  pushDoors: string;
  enter: string;
  enterCta: string;
  room: string;
  bench: string;
  benchTitle: string;
  benchEmpty: string;
  benchEmptyHint: string;
  benchHint: string;
  benchTakeaway: string;
  benchEmptyMark: string;
  benchDone: string;
  benchThanks: string;
  total: string;
  finishVisit: string;
  remove: string;
  garment: string;
  accessory: string;
  color: string;
  size: string;
  chooseSize: string;
  placedOnBench: string;
  placeOnBench: string;
  drawers: string;
  drawerN: string;
  touchToLook: string;
  prevRoom: string;
  nextRoom: string;
  openBench: string;
  mute: string;
  unmute: string;
  language: string;
  spanish: string;
  english: string;
};

export const UI_STRINGS: Record<Lang, UI> = {
  es: {
    atelier: 'Atelier',
    nomada: 'Nómada',
    pushDoors: 'Empuja las puertas →',
    enter: 'Entrar',
    enterCta: 'Entrar',
    room: 'Habitación',
    bench: 'Banco',
    benchTitle: 'Lo que te llevas',
    benchEmpty: 'El banco está vacío',
    benchEmptyHint: 'Recorre las habitaciones y coloca aquí lo que quieras conservar.',
    benchHint: 'Recoge lo que has elegido. Cada prenda espera sobre la madera.',
    benchTakeaway: 'Lo que te llevas',
    benchEmptyMark: '— vacío —',
    benchDone: 'La visita ha terminado.',
    benchThanks: 'Gracias por recorrer el armario.',
    total: 'Total',
    finishVisit: 'Finalizar la visita',
    remove: 'retirar',
    garment: 'Prenda',
    accessory: 'Accesorio',
    color: 'Color',
    size: 'Talla',
    chooseSize: 'Elige una talla',
    placedOnBench: 'Colocada en el banco',
    placeOnBench: 'Colocar en el banco',
    drawers: 'Cajones · accesorios',
    drawerN: 'Cajón',
    touchToLook: 'Tocar para mirar →',
    prevRoom: 'Habitación anterior',
    nextRoom: 'Siguiente habitación',
    openBench: 'Abrir el banco',
    mute: 'Activar sonido',
    unmute: 'Silenciar',
    language: 'Idioma',
    spanish: 'Español',
    english: 'English',
  },
  en: {
    atelier: 'Atelier',
    nomada: 'Nómada',
    pushDoors: 'Push the doors →',
    enter: 'Enter',
    enterCta: 'Enter',
    room: 'Room',
    bench: 'Bench',
    benchTitle: 'What you take with you',
    benchEmpty: 'The bench is empty',
    benchEmptyHint: 'Walk through the rooms and place here what you wish to keep.',
    benchHint: 'Gather what you have chosen. Each piece waits on the wood.',
    benchTakeaway: 'What you take with you',
    benchEmptyMark: '— empty —',
    benchDone: 'The visit has ended.',
    benchThanks: 'Thank you for walking through the wardrobe.',
    total: 'Total',
    finishVisit: 'End the visit',
    remove: 'remove',
    garment: 'Garment',
    accessory: 'Accessory',
    color: 'Colour',
    size: 'Size',
    chooseSize: 'Choose a size',
    placedOnBench: 'Placed on the bench',
    placeOnBench: 'Place on the bench',
    drawers: 'Drawers · accessories',
    drawerN: 'Drawer',
    touchToLook: 'Touch to look →',
    prevRoom: 'Previous room',
    nextRoom: 'Next room',
    openBench: 'Open the bench',
    mute: 'Enable sound',
    unmute: 'Mute',
    language: 'Language',
    spanish: 'Español',
    english: 'English',
  },
};

/** Per-language translatable content for collections & garments. */
export type LocalizedCollection = {
  name: string;
  tagline: string;
  poem: string;
  garments: { name: string; description: string }[];
  drawerItems: { name: string; description: string }[];
};

export const LOCALIZED: Record<Lang, Record<string, LocalizedCollection>> = {
  es: {
    refugio: {
      name: 'Refugio',
      tagline: 'La primera habitación',
      poem: 'Cada prenda aquí ha viajado contigo antes de que la encuentres.',
      garments: [
        { name: 'Abrigo Tierra', description: 'Lana virgen cardada, corte amplio, cuello envolvente. Tejido a mano en valles del norte.' },
        { name: 'Vestido Ceniza', description: 'Lino lavado con piedra. Cae suave, sin prisas, como el humo de una hoguera que se apaga.' },
        { name: 'Camisa Brezo', description: 'Algodón peinado, botones de nácar. La prenda que se queda cerca del fuego.' },
        { name: 'Pantalón Sendero', description: 'Sarga de lino y cáñamo. Tiro alto, pierna ancha, pensado para caminar.' },
      ],
      drawerItems: [
        { name: 'Bufanda Bruma', description: 'Cachemir hilado a mano. Larga como un camino de niebla.' },
      ],
    },
    'nomada-urbano': {
      name: 'Nómada Urbano',
      tagline: 'Segunda habitación',
      poem: 'La ciudad también es un paisaje que se lleva puesto.',
      garments: [
        { name: 'Gabardina Asfalto', description: 'Algodón encerado, doble botonadura. Impermeable al ruido y a la lluvia.' },
        { name: 'Camisa Faro', description: 'Jersey de algodón peso pesado. El punto de luz que guía de noche.' },
        { name: 'Traje Callejón', description: 'Lana fresca, hombro natural. Para perderse y encontrarse en la misma avenida.' },
        { name: 'Pantalón Tránsito', description: 'Sarga elástica, corte afilado. Pensado para el movimiento perpetuo.' },
      ],
      drawerItems: [
        { name: 'Gorra Vigía', description: 'Lona encerada, visera curvada. El vigía del cruce.' },
      ],
    },
    desierto: {
      name: 'Desierto',
      tagline: 'Tercera habitación',
      poem: 'Aquí todo se reduce al sol, la sombra y el paso.',
      garments: [
        { name: 'Kaftán Dunas', description: 'Seda arenosa, manga amplia. Fluye como el viento sobre la arena.' },
        { name: 'Chilaba Sol', description: 'Algodón crudo, capucha profunda. La sombra que se lleva puesta.' },
        { name: 'Túnica Oasis', description: 'Lino vaporoso, bordados de hilo. Un espejo de agua en tela.' },
        { name: 'Sarouel Caravana', description: 'Algodón teñido con índigo. Pierna amplia, paso libre.' },
      ],
      drawerItems: [
        { name: 'Foulard Zaguía', description: 'Seda teñida a mano. La guía del viajero.' },
      ],
    },
  },
  en: {
    refugio: {
      name: 'Refuge',
      tagline: 'The first room',
      poem: 'Every piece here has travelled with you before you find it.',
      garments: [
        { name: 'Earth Coat', description: 'Carded virgin wool, wide cut, enveloping collar. Hand-woven in northern valleys.' },
        { name: 'Ash Dress', description: 'Stone-washed linen. Falls softly, unhurried, like smoke from a dying fire.' },
        { name: 'Heather Shirt', description: 'Combed cotton, mother-of-pearl buttons. The garment that stays near the fire.' },
        { name: 'Path Trousers', description: 'Linen-hemp twill. High rise, wide leg, made for walking.' },
      ],
      drawerItems: [
        { name: 'Mist Scarf', description: 'Hand-spun cashmere. Long as a path of mist.' },
      ],
    },
    'nomada-urbano': {
      name: 'Urban Nomad',
      tagline: 'Second room',
      poem: 'The city is also a landscape you wear.',
      garments: [
        { name: 'Asphalt Trench', description: 'Waxed cotton, double-breasted. Waterproof against noise and rain.' },
        { name: 'Lighthouse Shirt', description: 'Heavyweight cotton jersey. The point of light that guides at night.' },
        { name: 'Alley Suit', description: 'Fresh wool, natural shoulder. To lose and find yourself on the same avenue.' },
        { name: 'Transit Trousers', description: 'Stretch twill, sharp cut. Made for perpetual motion.' },
      ],
      drawerItems: [
        { name: 'Lookout Cap', description: 'Waxed canvas, curved visor. The crossing watcher.' },
      ],
    },
    desierto: {
      name: 'Desert',
      tagline: 'Third room',
      poem: 'Here everything reduces to sun, shadow and the stride.',
      garments: [
        { name: 'Dune Kaftan', description: 'Sandy silk, wide sleeve. Flows like wind over sand.' },
        { name: 'Sun Djellaba', description: 'Raw cotton, deep hood. The shadow you wear.' },
        { name: 'Oasis Tunic', description: 'Vaporous linen, thread embroidery. A mirror of water in cloth.' },
        { name: 'Caravan Sarouel', description: 'Indigo-dyed cotton. Wide leg, free stride.' },
      ],
      drawerItems: [
        { name: 'Guide Foulard', description: 'Hand-dyed silk. The traveller\'s guide.' },
      ],
    },
  },
};

export const ENTRANCE_POEM: Record<Lang, string> = {
  es: 'No es una tienda. Es un armario que se recorre. Empuja las puertas y entra.',
  en: 'It is not a shop. It is a wardrobe you walk through. Push the doors and enter.',
};

export const VARIATION_NAMES: Record<string, Record<Lang, string>> = {
  Tierra: { es: 'Tierra', en: 'Earth' },
  Nieve: { es: 'Nieve', en: 'Snow' },
  Carbón: { es: 'Carbón', en: 'Charcoal' },
  Ceniza: { es: 'Ceniza', en: 'Ash' },
  Arcilla: { es: 'Arcilla', en: 'Clay' },
  Musgo: { es: 'Musgo', en: 'Moss' },
  Brezo: { es: 'Brezo', en: 'Heather' },
  Olivácea: { es: 'Olivácea', en: 'Olive' },
  Sendero: { es: 'Sendero', en: 'Path' },
  Arena: { es: 'Arena', en: 'Sand' },
  Bruma: { es: 'Bruma', en: 'Mist' },
  Asfalto: { es: 'Asfalto', en: 'Asphalt' },
  Neón: { es: 'Neón', en: 'Neon' },
  Hueso: { es: 'Hueso', en: 'Bone' },
  Faro: { es: 'Faro', en: 'Lighthouse' },
  Medianoche: { es: 'Medianoche', en: 'Midnight' },
  Callejón: { es: 'Callejón', en: 'Alley' },
  Pizarra: { es: 'Pizarra', en: 'Slate' },
  Tránsito: { es: 'Tránsito', en: 'Transit' },
  Grafito: { es: 'Grafito', en: 'Graphite' },
  Vigía: { es: 'Vigía', en: 'Lookout' },
  Dunas: { es: 'Dunas', en: 'Dunes' },
  Terracota: { es: 'Terracota', en: 'Terracotta' },
  Índigo: { es: 'Índigo', en: 'Indigo' },
  Sol: { es: 'Sol', en: 'Sun' },
  Cobre: { es: 'Cobre', en: 'Copper' },
  Oasis: { es: 'Oasis', en: 'Oasis' },
  Azafrán: { es: 'Azafrán', en: 'Saffron' },
  Caravana: { es: 'Caravana', en: 'Caravan' },
  Zaguía: { es: 'Zaguía', en: 'Guide' },
};

export function tVar(name: string, lang: Lang): string {
  return VARIATION_NAMES[name]?.[lang] ?? name;
}

export function formatPrice(price: number, lang: Lang): string {
  if (lang === 'en') return `€${price}`;
  return `€${price}`;
}
