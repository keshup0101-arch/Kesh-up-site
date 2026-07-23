export type Variation = {
  name: string;
  hex: string;
  img: string;
};

export type Garment = {
  id: string;
  name: string;
  price: number;
  description: string;
  defaultColor: string;
  variations: Variation[];
  sizes: string[];
  accessory?: boolean;
};

export type Collection = {
  id: string;
  name: string;
  tagline: string;
  poem: string;
  wall: string;
  wallEdge: string;
  floor: string;
  accent: string;
  accentText: string;
  light: string;
  garments: Garment[];
  drawerItems: Garment[];
};

export const COLLECTIONS: Collection[] = [
  {
    id: 'refugio',
    name: 'Refugio',
    tagline: 'La primera habitación',
    poem: 'Cada prenda aquí ha viajado contigo antes de que la encuentres.',
    wall: '#2a211b',
    wallEdge: '#1c1510',
    floor: '#3a2c20',
    accent: '#c9a87f',
    accentText: '#f0e2cf',
    light: 'rgba(220, 198, 164, 0.18)',
    garments: [
      {
        id: 'r1',
        name: 'Abrigo Tierra',
        price: 480,
        description: 'Lana virgen cardada, corte amplio, cuello envolvente. Tejido a mano en valles del norte.',
        defaultColor: '#7d5733',
        variations: [
          { name: 'Tierra', hex: '#7d5733', img: 'https://i.imgur.com/EzbPszY.png' },
          { name: 'Nieve', hex: '#e8e2d8', img: 'https://i.imgur.com/bsebyCx.png' },
          { name: 'Carbón', hex: '#2b2622', img: 'https://i.imgur.com/0HMJ6Xp.png' },
        ],
        sizes: ['XS', 'S', 'M', 'L'],
      },
      {
        id: 'r2',
        name: 'Vestido Ceniza',
        price: 320,
        description: 'Lino lavado con piedra. Cae suave, sin prisas, como el humo de una hoguera que se apaga.',
        defaultColor: '#b9a991',
        variations: [
          { name: 'Ceniza', hex: '#b9a991', img: 'https://i.imgur.com/wmbdQNe.png' },
          { name: 'Arcilla', hex: '#b07a5a', img: 'https://i.imgur.com/ysmIvMR.png' },
          { name: 'Musgo', hex: '#6b7355', img: 'https://i.imgur.com/BeT9evc.png' },
        ],
        sizes: ['XS', 'S', 'M', 'L'],
      },
      {
        id: 'r3',
        name: 'Camisa Brezo',
        price: 190,
        description: 'Algodón peinado, botones de nácar. La prenda que se queda cerca del fuego.',
        defaultColor: '#d8c7ad',
        variations: [
          { name: 'Brezo', hex: '#d8c7ad', img: 'https://i.imgur.com/jzpP1sZ.png' },
          { name: 'Olivácea', hex: '#7c7a52', img: 'https://i.imgur.com/oRxQYjk.png' },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
      },
      {
        id: 'r4',
        name: 'Pantalón Sendero',
        price: 240,
        description: 'Sarga de lino y cáñamo. Tiro alto, pierna ancha, pensado para caminar.',
        defaultColor: '#5e4126',
        variations: [
          { name: 'Sendero', hex: '#5e4126', img: 'https://i.imgur.com/UhuBV2L.png' },
          { name: 'Arena', hex: '#c4ab86', img: 'https://i.imgur.com/esopWbS.png' },
        ],
        sizes: ['S', 'M', 'L'],
      },
    ],
    drawerItems: [
      {
        id: 'r-a1',
        name: 'Bufanda Bruma',
        price: 120,
        description: 'Cachemir hilado a mano. Larga como un camino de niebla.',
        defaultColor: '#cfc4b4',
        variations: [{ name: 'Bruma', hex: '#cfc4b4', img: 'https://i.imgur.com/UWmk94g.png' }],
        sizes: ['Única'],
        accessory: true,
      },
    ],
  },
  {
    id: 'nomada-urbano',
    name: 'Nómada Urbano',
    tagline: 'Segunda habitación',
    poem: 'La ciudad también es un paisaje que se lleva puesto.',
    wall: '#1a1d22',
    wallEdge: '#0e1014',
    floor: '#23262b',
    accent: '#8a9bb0',
    accentText: '#d4dde8',
    light: 'rgba(138, 155, 176, 0.16)',
    garments: [
      {
        id: 'n1',
        name: 'Gabardina Asfalto',
        price: 540,
        description: 'Algodón encerado, doble botonadura. Impermeable al ruido y a la lluvia.',
        defaultColor: '#2b2f35',
        variations: [
          { name: 'Asfalto', hex: '#2b2f35', img: 'https://i.imgur.com/IwQOWJC.png' },
          { name: 'Neón', hex: '#3a4a5a', img: 'https://i.imgur.com/nfwDYo5.png' },
          { name: 'Hueso', hex: '#d8d2c4', img: 'https://i.imgur.com/toBsmPP.png' },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
      },
      {
        id: 'n2',
        name: 'Camisa Faro',
        price: 110,
        description: 'Jersey de algodón peso pesado. El punto de luz que guía de noche.',
        defaultColor: '#e8e4dc',
        variations: [
          { name: 'Faro', hex: '#e8e4dc', img: 'https://i.imgur.com/d5Wcy8P.png' },
          { name: 'Medianoche', hex: '#1b1e24', img: 'https://i.imgur.com/KN5vvrk.png' },
        ],
        sizes: ['XS', 'S', 'M', 'L'],
      },
      {
        id: 'n3',
        name: 'Traje Callejón',
        price: 620,
        description: 'Lana fresca, hombro natural. Para perderse y encontrarse en la misma avenida.',
        defaultColor: '#4a4f57',
        variations: [
          { name: 'Callejón', hex: '#4a4f57', img: 'https://i.imgur.com/KAzBmKH.png' },
          { name: 'Pizarra', hex: '#2a2d33', img: 'https://i.imgur.com/GY1En81.png' },
        ],
        sizes: ['S', 'M', 'L'],
      },
      {
        id: 'n4',
        name: 'Pantalón Tránsito',
        price: 280,
        description: 'Sarga elástica, corte afilado. Pensado para el movimiento perpetuo.',
        defaultColor: '#33373d',
        variations: [
          { name: 'Tránsito', hex: '#33373d', img: 'https://i.imgur.com/ugmAGHz.png' },
          { name: 'Grafito', hex: '#1a1c20', img: 'https://i.imgur.com/zjoSCgG.png' },
        ],
        sizes: ['S', 'M', 'L'],
      },
    ],
    drawerItems: [
      {
        id: 'n-a1',
        name: 'Gorra Vigía',
        price: 85,
        description: 'Lona encerada, visera curvada. El vigía del cruce.',
        defaultColor: '#1f2228',
        variations: [{ name: 'Vigía', hex: '#1f2228', img: 'https://i.imgur.com/Yb2tb2S.png' }],
        sizes: ['Única'],
        accessory: true,
      },
    ],
  },
  {
    id: 'desierto',
    name: 'Desierto',
    tagline: 'Tercera habitación',
    poem: 'Aquí todo se reduce al sol, la sombra y el paso.',
    wall: '#c9a877',
    wallEdge: '#a8855a',
    floor: '#d8b884',
    accent: '#9a4a2a',
    accentText: '#3a1d10',
    light: 'rgba(255, 220, 160, 0.22)',
    garments: [
      {
        id: 'd1',
        name: 'Kaftán Dunas',
        price: 360,
        description: 'Seda arenosa, manga amplia. Fluye como el viento sobre la arena.',
        defaultColor: '#e8d4a8',
        variations: [
          { name: 'Dunas', hex: '#e8d4a8', img: 'https://i.imgur.com/2uy5ZQ0.png' },
          { name: 'Terracota', hex: '#b5613a', img: 'https://i.imgur.com/bqJaLtU.png' },
          { name: 'Índigo', hex: '#2a3a55', img: 'https://i.imgur.com/SYJJD2d.png' },
        ],
        sizes: ['XS', 'S', 'M', 'L'],
      },
      {
        id: 'd2',
        name: 'Chilaba Sol',
        price: 410,
        description: 'Algodón crudo, capucha profunda. La sombra que se lleva puesta.',
        defaultColor: '#f0e2c0',
        variations: [
          { name: 'Sol', hex: '#f0e2c0', img: 'https://i.imgur.com/agkXYhl.png' },
          { name: 'Cobre', hex: '#9a5a32', img: 'https://i.imgur.com/VxZk6Gb.png' },
        ],
        sizes: ['S', 'M', 'L'],
      },
      {
        id: 'd3',
        name: 'Túnica Oasis',
        price: 220,
        description: 'Lino vaporoso, bordados de hilo. Un espejo de agua en tela.',
        defaultColor: '#cfe0d8',
        variations: [
          { name: 'Oasis', hex: '#cfe0d8', img: 'https://i.imgur.com/DmN9DVC.png' },
          { name: 'Azafrán', hex: '#d39a3a', img: 'https://i.imgur.com/JJJgLg5.png' },
        ],
        sizes: ['XS', 'S', 'M', 'L'],
      },
      {
        id: 'd4',
        name: 'Sarouel Caravana',
        price: 260,
        description: 'Algodón teñido con índigo. Pierna amplia, paso libre.',
        defaultColor: '#3a4a6a',
        variations: [
          { name: 'Caravana', hex: '#3a4a6a', img: 'https://i.imgur.com/GZn6vAR.png' },
          { name: 'Arena', hex: '#d8be8a', img: 'https://i.imgur.com/CXpqzZi.png' },
        ],
        sizes: ['S', 'M', 'L'],
      },
    ],
    drawerItems: [
      {
        id: 'd-a1',
        name: 'Foulard Zaguía',
        price: 90,
        description: 'Seda teñida a mano. La guía del viajero.',
        defaultColor: '#c45a2a',
        variations: [{ name: 'Zaguía', hex: '#c45a2a', img: 'https://i.imgur.com/G3gBW6N.png' }],
        sizes: ['Única'],
        accessory: true,
      },
    ],
  },
];

export const ENTRANCE_POEM =
  'No es una tienda. Es un armario que se recorre. Empuja las puertas y entra.';
