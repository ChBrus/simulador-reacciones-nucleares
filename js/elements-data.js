/**
 * Base de datos de Elementos Químicos y Partículas Nucleares
 * Incluye los 118 elementos periódicos, partículas subatómicas estándar,
 * masas isotópicas de referencia (en unidades de masa atómica u)
 * y fórmula semiempírica de Weizsäcker para cualquier isótopo.
 */

export const PARTICLES = [
  { id: 'alpha', symbol: 'α', altSymbol: '⁴₂He', name: 'Partícula Alfa', z: 2, a: 4, mass: 4.001506, charge: 2, desc: 'Núcleo de Helio-4' },
  { id: 'proton', symbol: 'p', altSymbol: '¹₁H', name: 'Protón', z: 1, a: 1, mass: 1.007276, charge: 1, desc: 'Núcleo de Hidrógeno-1' },
  { id: 'neutron', symbol: 'n', altSymbol: '¹₀n', name: 'Neutrón', z: 0, a: 1, mass: 1.008665, charge: 0, desc: 'Nucleón neutro' },
  { id: 'deuteron', symbol: 'd', altSymbol: '²₁H', name: 'Deuterón', z: 1, a: 2, mass: 2.013553, charge: 1, desc: 'Núcleo de Deuterio (H-2)' },
  { id: 'triton', symbol: 't', altSymbol: '³₁H', name: 'Tritón', z: 1, a: 3, mass: 3.015501, charge: 1, desc: 'Núcleo de Tritio (H-3)' },
  { id: 'beta_minus', symbol: 'β⁻', altSymbol: '⁰₋₁e', name: 'Partícula Beta menos', z: -1, a: 0, mass: 0.00054858, charge: -1, desc: 'Electrón nuclear' },
  { id: 'beta_plus', symbol: 'β⁺', altSymbol: '⁰₊₁e', name: 'Partícula Beta más (Positrón)', z: 1, a: 0, mass: 0.00054858, charge: 1, desc: 'Antipartícula del electrón' },
  { id: 'gamma', symbol: 'γ', altSymbol: '⁰₀γ', name: 'Fotón Gamma', z: 0, a: 0, mass: 0.0, charge: 0, desc: 'Radiación electromagnética' }
];

// Tabla de elementos periódicos (1 a 118)
export const ELEMENTS = [
  { z: 1, symbol: 'H', name: 'Hidrógeno', mass: 1.008, commonA: 1, period: 1, group: 1, category: 'nonmetal' },
  { z: 2, symbol: 'He', name: 'Helio', mass: 4.0026, commonA: 4, period: 1, group: 18, category: 'noble-gas' },
  { z: 3, symbol: 'Li', name: 'Litio', mass: 6.94, commonA: 7, period: 2, group: 1, category: 'alkali' },
  { z: 4, symbol: 'Be', name: 'Berilio', mass: 9.0122, commonA: 9, period: 2, group: 2, category: 'alkaline-earth' },
  { z: 5, symbol: 'B', name: 'Boro', mass: 10.81, commonA: 11, period: 2, group: 13, category: 'metalloid' },
  { z: 6, symbol: 'C', name: 'Carbono', mass: 12.011, commonA: 12, period: 2, group: 14, category: 'nonmetal' },
  { z: 7, symbol: 'N', name: 'Nitrógeno', mass: 14.007, commonA: 14, period: 2, group: 15, category: 'nonmetal' },
  { z: 8, symbol: 'O', name: 'Oxígeno', mass: 15.999, commonA: 16, period: 2, group: 16, category: 'nonmetal' },
  { z: 9, symbol: 'F', name: 'Flúor', mass: 18.998, commonA: 19, period: 2, group: 17, category: 'halogen' },
  { z: 10, symbol: 'Ne', name: 'Neón', mass: 20.180, commonA: 20, period: 2, group: 18, category: 'noble-gas' },
  { z: 11, symbol: 'Na', name: 'Sodio', mass: 22.990, commonA: 23, period: 3, group: 1, category: 'alkali' },
  { z: 12, symbol: 'Mg', name: 'Magnesio', mass: 24.305, commonA: 24, period: 3, group: 2, category: 'alkaline-earth' },
  { z: 13, symbol: 'Al', name: 'Aluminio', mass: 26.982, commonA: 27, period: 3, group: 13, category: 'post-transition' },
  { z: 14, symbol: 'Si', name: 'Silicio', mass: 28.085, commonA: 28, period: 3, group: 14, category: 'metalloid' },
  { z: 15, symbol: 'P', name: 'Fósforo', mass: 30.974, commonA: 31, period: 3, group: 15, category: 'nonmetal' },
  { z: 16, symbol: 'S', name: 'Azufre', mass: 32.06, commonA: 32, period: 3, group: 16, category: 'nonmetal' },
  { z: 17, symbol: 'Cl', name: 'Cloro', mass: 35.45, commonA: 35, period: 3, group: 17, category: 'halogen' },
  { z: 18, symbol: 'Ar', name: 'Argón', mass: 39.948, commonA: 40, period: 3, group: 18, category: 'noble-gas' },
  { z: 19, symbol: 'K', name: 'Potasio', mass: 39.098, commonA: 39, period: 4, group: 1, category: 'alkali' },
  { z: 20, symbol: 'Ca', name: 'Calcio', mass: 40.078, commonA: 40, period: 4, group: 2, category: 'alkaline-earth' },
  { z: 21, symbol: 'Sc', name: 'Escandio', mass: 44.956, commonA: 45, period: 4, group: 3, category: 'transition' },
  { z: 22, symbol: 'Ti', name: 'Titanio', mass: 47.867, commonA: 48, period: 4, group: 4, category: 'transition' },
  { z: 23, symbol: 'V', name: 'Vanadio', mass: 50.942, commonA: 51, period: 4, group: 5, category: 'transition' },
  { z: 24, symbol: 'Cr', name: 'Cromo', mass: 51.996, commonA: 52, period: 4, group: 6, category: 'transition' },
  { z: 25, symbol: 'Mn', name: 'Manganeso', mass: 54.938, commonA: 55, period: 4, group: 7, category: 'transition' },
  { z: 26, symbol: 'Fe', name: 'Hierro', mass: 55.845, commonA: 56, period: 4, group: 8, category: 'transition' },
  { z: 27, symbol: 'Co', name: 'Cobalto', mass: 58.933, commonA: 59, period: 4, group: 9, category: 'transition' },
  { z: 28, symbol: 'Ni', name: 'Níquel', mass: 58.693, commonA: 58, period: 4, group: 10, category: 'transition' },
  { z: 29, symbol: 'Cu', name: 'Cobre', mass: 63.546, commonA: 63, period: 4, group: 11, category: 'transition' },
  { z: 30, symbol: 'Zn', name: 'Zinc', mass: 65.38, commonA: 64, period: 4, group: 12, category: 'transition' },
  { z: 31, symbol: 'Ga', name: 'Galio', mass: 69.723, commonA: 69, period: 4, group: 13, category: 'post-transition' },
  { z: 32, symbol: 'Ge', name: 'Germanio', mass: 72.630, commonA: 74, period: 4, group: 14, category: 'metalloid' },
  { z: 33, symbol: 'As', name: 'Arsénico', mass: 74.922, commonA: 75, period: 4, group: 15, category: 'metalloid' },
  { z: 34, symbol: 'Se', name: 'Selenio', mass: 78.971, commonA: 80, period: 4, group: 16, category: 'nonmetal' },
  { z: 35, symbol: 'Br', name: 'Bromo', mass: 79.904, commonA: 79, period: 4, group: 17, category: 'halogen' },
  { z: 36, symbol: 'Kr', name: 'Kriptón', mass: 83.798, commonA: 84, period: 4, group: 18, category: 'noble-gas' },
  { z: 37, symbol: 'Rb', name: 'Rubidio', mass: 85.468, commonA: 85, period: 5, group: 1, category: 'alkali' },
  { z: 38, symbol: 'Sr', name: 'Estroncio', mass: 87.62, commonA: 88, period: 5, group: 2, category: 'alkaline-earth' },
  { z: 39, symbol: 'Y', name: 'Itrio', mass: 88.906, commonA: 89, period: 5, group: 3, category: 'transition' },
  { z: 40, symbol: 'Zr', name: 'Circonio', mass: 91.224, commonA: 90, period: 5, group: 4, category: 'transition' },
  { z: 41, symbol: 'Nb', name: 'Niobio', mass: 92.906, commonA: 93, period: 5, group: 5, category: 'transition' },
  { z: 42, symbol: 'Mo', name: 'Molibdeno', mass: 95.95, commonA: 98, period: 5, group: 6, category: 'transition' },
  { z: 43, symbol: 'Tc', name: 'Tecnecio', mass: 98, commonA: 98, period: 5, group: 7, category: 'transition' },
  { z: 44, symbol: 'Ru', name: 'Rutenio', mass: 101.07, commonA: 102, period: 5, group: 8, category: 'transition' },
  { z: 45, symbol: 'Rh', name: 'Rodio', mass: 102.91, commonA: 103, period: 5, group: 9, category: 'transition' },
  { z: 46, symbol: 'Pd', name: 'Paladio', mass: 106.42, commonA: 106, period: 5, group: 10, category: 'transition' },
  { z: 47, symbol: 'Ag', name: 'Plata', mass: 107.87, commonA: 107, period: 5, group: 11, category: 'transition' },
  { z: 48, symbol: 'Cd', name: 'Cadmio', mass: 112.41, commonA: 114, period: 5, group: 12, category: 'transition' },
  { z: 49, symbol: 'In', name: 'Indio', mass: 114.82, commonA: 115, period: 5, group: 13, category: 'post-transition' },
  { z: 50, symbol: 'Sn', name: 'Estaño', mass: 118.71, commonA: 120, period: 5, group: 14, category: 'post-transition' },
  { z: 51, symbol: 'Sb', name: 'Antimonio', mass: 121.76, commonA: 121, period: 5, group: 15, category: 'metalloid' },
  { z: 52, symbol: 'Te', name: 'Telurio', mass: 127.60, commonA: 130, period: 5, group: 16, category: 'metalloid' },
  { z: 53, symbol: 'I', name: 'Yodo', mass: 126.90, commonA: 127, period: 5, group: 17, category: 'halogen' },
  { z: 54, symbol: 'Xe', name: 'Xenón', mass: 131.29, commonA: 132, period: 5, group: 18, category: 'noble-gas' },
  { z: 55, symbol: 'Cs', name: 'Cesio', mass: 132.91, commonA: 133, period: 6, group: 1, category: 'alkali' },
  { z: 56, symbol: 'Ba', name: 'Bario', mass: 137.33, commonA: 138, period: 6, group: 2, category: 'alkaline-earth' },
  { z: 57, symbol: 'La', name: 'Lantano', mass: 138.91, commonA: 139, period: 6, group: 3, category: 'lanthanide' },
  { z: 58, symbol: 'Ce', name: 'Cerio', mass: 140.12, commonA: 140, period: 6, group: 3, category: 'lanthanide' },
  { z: 59, symbol: 'Pr', name: 'Praseodimio', mass: 140.91, commonA: 141, period: 6, group: 3, category: 'lanthanide' },
  { z: 60, symbol: 'Nd', name: 'Neodimio', mass: 144.24, commonA: 142, period: 6, group: 3, category: 'lanthanide' },
  { z: 61, symbol: 'Pm', name: 'Prometio', mass: 145, commonA: 145, period: 6, group: 3, category: 'lanthanide' },
  { z: 62, symbol: 'Sm', name: 'Samario', mass: 150.36, commonA: 152, period: 6, group: 3, category: 'lanthanide' },
  { z: 63, symbol: 'Eu', name: 'Europio', mass: 151.96, commonA: 153, period: 6, group: 3, category: 'lanthanide' },
  { z: 64, symbol: 'Gd', name: 'Gadolinio', mass: 157.25, commonA: 158, period: 6, group: 3, category: 'lanthanide' },
  { z: 65, symbol: 'Tb', name: 'Terbio', mass: 158.93, commonA: 159, period: 6, group: 3, category: 'lanthanide' },
  { z: 66, symbol: 'Dy', name: 'Disprosio', mass: 162.50, commonA: 164, period: 6, group: 3, category: 'lanthanide' },
  { z: 67, symbol: 'Ho', name: 'Holmio', mass: 164.93, commonA: 165, period: 6, group: 3, category: 'lanthanide' },
  { z: 68, symbol: 'Er', name: 'Erbio', mass: 167.26, commonA: 166, period: 6, group: 3, category: 'lanthanide' },
  { z: 69, symbol: 'Tm', name: 'Tulio', mass: 168.93, commonA: 169, period: 6, group: 3, category: 'lanthanide' },
  { z: 70, symbol: 'Yb', name: 'Iterbio', mass: 173.05, commonA: 174, period: 6, group: 3, category: 'lanthanide' },
  { z: 71, symbol: 'Lu', name: 'Lutecio', mass: 174.97, commonA: 175, period: 6, group: 3, category: 'lanthanide' },
  { z: 72, symbol: 'Hf', name: 'Hafnio', mass: 178.49, commonA: 180, period: 6, group: 4, category: 'transition' },
  { z: 73, symbol: 'Ta', name: 'Tántalo', mass: 180.95, commonA: 181, period: 6, group: 5, category: 'transition' },
  { z: 74, symbol: 'W', name: 'Wolframio', mass: 183.84, commonA: 184, period: 6, group: 6, category: 'transition' },
  { z: 75, symbol: 'Re', name: 'Renio', mass: 186.21, commonA: 187, period: 6, group: 7, category: 'transition' },
  { z: 76, symbol: 'Os', name: 'Osmio', mass: 190.23, commonA: 192, period: 6, group: 8, category: 'transition' },
  { z: 77, symbol: 'Ir', name: 'Iridio', mass: 192.22, commonA: 193, period: 6, group: 9, category: 'transition' },
  { z: 78, symbol: 'Pt', name: 'Platino', mass: 195.08, commonA: 195, period: 6, group: 10, category: 'transition' },
  { z: 79, symbol: 'Au', name: 'Oro', mass: 196.97, commonA: 197, period: 6, group: 11, category: 'transition' },
  { z: 80, symbol: 'Hg', name: 'Mercurio', mass: 200.59, commonA: 202, period: 6, group: 12, category: 'transition' },
  { z: 81, symbol: 'Tl', name: 'Talio', mass: 204.38, commonA: 205, period: 6, group: 13, category: 'post-transition' },
  { z: 82, symbol: 'Pb', name: 'Plomo', mass: 207.2, commonA: 208, period: 6, group: 14, category: 'post-transition' },
  { z: 83, symbol: 'Bi', name: 'Bismuto', mass: 208.98, commonA: 209, period: 6, group: 15, category: 'post-transition' },
  { z: 84, symbol: 'Po', name: 'Polonio', mass: 209, commonA: 209, period: 6, group: 16, category: 'post-transition' },
  { z: 85, symbol: 'At', name: 'Astato', mass: 210, commonA: 210, period: 6, group: 17, category: 'halogen' },
  { z: 86, symbol: 'Rn', name: 'Radón', mass: 222, commonA: 222, period: 6, group: 18, category: 'noble-gas' },
  { z: 87, symbol: 'Fr', name: 'Francio', mass: 223, commonA: 223, period: 7, group: 1, category: 'alkali' },
  { z: 88, symbol: 'Ra', name: 'Radio', mass: 226, commonA: 226, period: 7, group: 2, category: 'alkaline-earth' },
  { z: 89, symbol: 'Ac', name: 'Actinio', mass: 227, commonA: 227, period: 7, group: 3, category: 'actinide' },
  { z: 90, symbol: 'Th', name: 'Torio', mass: 232.04, commonA: 232, period: 7, group: 3, category: 'actinide' },
  { z: 91, symbol: 'Pa', name: 'Protactinio', mass: 231.04, commonA: 231, period: 7, group: 3, category: 'actinide' },
  { z: 92, symbol: 'U', name: 'Uranio', mass: 238.03, commonA: 238, period: 7, group: 3, category: 'actinide' },
  { z: 93, symbol: 'Np', name: 'Neptunio', mass: 237, commonA: 237, period: 7, group: 3, category: 'actinide' },
  { z: 94, symbol: 'Pu', name: 'Plutonio', mass: 244, commonA: 244, period: 7, group: 3, category: 'actinide' },
  { z: 95, symbol: 'Am', name: 'Americio', mass: 243, commonA: 243, period: 7, group: 3, category: 'actinide' },
  { z: 96, symbol: 'Cm', name: 'Curio', mass: 247, commonA: 247, period: 7, group: 3, category: 'actinide' },
  { z: 97, symbol: 'Bk', name: 'Berkelio', mass: 247, commonA: 247, period: 7, group: 3, category: 'actinide' },
  { z: 98, symbol: 'Cf', name: 'Californio', mass: 251, commonA: 251, period: 7, group: 3, category: 'actinide' },
  { z: 99, symbol: 'Es', name: 'Einstenio', mass: 252, commonA: 252, period: 7, group: 3, category: 'actinide' },
  { z: 100, symbol: 'Fm', name: 'Fermio', mass: 257, commonA: 257, period: 7, group: 3, category: 'actinide' },
  { z: 101, symbol: 'Md', name: 'Mendelevio', mass: 258, commonA: 258, period: 7, group: 3, category: 'actinide' },
  { z: 102, symbol: 'No', name: 'Nobelio', mass: 259, commonA: 259, period: 7, group: 3, category: 'actinide' },
  { z: 103, symbol: 'Lr', name: 'Laurencio', mass: 266, commonA: 262, period: 7, group: 3, category: 'actinide' },
  { z: 104, symbol: 'Rf', name: 'Rutherfordio', mass: 267, commonA: 267, period: 7, group: 4, category: 'transition' },
  { z: 105, symbol: 'Db', name: 'Dubnio', mass: 268, commonA: 268, period: 7, group: 5, category: 'transition' },
  { z: 106, symbol: 'Sg', name: 'Seaborgio', mass: 269, commonA: 269, period: 7, group: 6, category: 'transition' },
  { z: 107, symbol: 'Bh', name: 'Bohrio', mass: 270, commonA: 270, period: 7, group: 7, category: 'transition' },
  { z: 108, symbol: 'Hs', name: 'Hassio', mass: 277, commonA: 277, period: 7, group: 8, category: 'transition' },
  { z: 109, symbol: 'Mt', name: 'Meitnerio', mass: 278, commonA: 278, period: 7, group: 9, category: 'transition' },
  { z: 110, symbol: 'Ds', name: 'Darmstatio', mass: 281, commonA: 281, period: 7, group: 10, category: 'transition' },
  { z: 111, symbol: 'Rg', name: 'Roentgenio', mass: 282, commonA: 282, period: 7, group: 11, category: 'transition' },
  { z: 112, symbol: 'Cn', name: 'Copernicio', mass: 285, commonA: 285, period: 7, group: 12, category: 'transition' },
  { z: 113, symbol: 'Nh', name: 'Nihonio', mass: 286, commonA: 286, period: 7, group: 13, category: 'post-transition' },
  { z: 114, symbol: 'Fl', name: 'Flerovio', mass: 289, commonA: 289, period: 7, group: 14, category: 'post-transition' },
  { z: 115, symbol: 'Mc', name: 'Moscovio', mass: 290, commonA: 290, period: 7, group: 15, category: 'post-transition' },
  { z: 116, symbol: 'Lv', name: 'Livermorio', mass: 293, commonA: 293, period: 7, group: 16, category: 'post-transition' },
  { z: 117, symbol: 'Ts', name: 'Teneso', mass: 294, commonA: 294, period: 7, group: 17, category: 'halogen' },
  { z: 118, symbol: 'Og', name: 'Oganesón', mass: 294, commonA: 294, period: 7, group: 18, category: 'noble-gas' }
];

// Masas isotópicas exactas de referencia (en unidades u, NIST / AME2020)
// Clave: "Z-A"
export const ISOTOPE_MASSES = {
  // Partículas y núcleos ligeros
  '0-1': 1.008664916,     // neutrón
  '1-1': 1.007825032,     // H-1 (protón atómico)
  '1-2': 2.014101778,     // H-2 (deuterio)
  '1-3': 3.016049281,     // H-3 (tritio)
  '2-3': 3.016029322,     // He-3
  '2-4': 4.002603254,     // He-4 (alfa)
  '3-6': 6.015122887,     // Li-6
  '3-7': 7.016003437,     // Li-7
  '4-9': 9.01218307,      // Be-9
  '5-10': 10.0129370,     // B-10 (Problema 2)
  '5-11': 11.0093054,     // B-11
  '6-12': 12.0000000,     // C-12 estándar
  '6-13': 13.003354835,   // C-13 (Problema 2)
  '6-14': 14.003241988,   // C-14
  '7-14': 14.003074004,   // N-14 (Problema 1)
  '7-15': 15.000108898,   // N-15
  '8-16': 15.994914619,   // O-16 (Problema 5)
  '8-17': 16.999131757,   // O-17 (Problema 1 y 5)
  '8-18': 17.999159613,   // O-18
  '9-19': 18.998403163,   // F-19
  '10-20': 19.992440175,  // Ne-20
  '11-23': 22.989769282,  // Na-23
  '11-24': 23.99096278,   // Na-24 (Problema 3)
  '12-24': 23.985041697,  // Mg-24
  '13-27': 26.98153853,   // Al-27 (Problema 3 y 4)
  '14-28': 27.976926535,  // Si-28
  '15-30': 29.9783138,    // P-30 (Problema 4)
  '15-31': 30.973761998,  // P-31
  '16-32': 31.972071174,  // S-32
  '17-35': 34.968852682,  // Cl-35
  '19-39': 38.963706486,  // K-39
  '20-40': 39.962590863,  // Ca-40
  '26-56': 55.9349375,    // Fe-56
  '36-92': 91.926156,     // Kr-92 (fisión)
  '56-141': 140.914411,   // Ba-141 (fisión)
  '92-235': 235.0439299,  // U-235 (fisión)
  '92-238': 238.0507882   // U-238
};

/**
 * Obtiene la masa atómica precisa o estimada para un par (Z, A) en unidades u.
 * Utiliza valores experimentales si existen, o la fórmula semiempírica de Weizsäcker.
 */
export function getIsotopeMass(z, a) {
  // Casos especiales
  if (z === 0 && a === 1) return 1.008665; // neutrón
  if (z === -1 && a === 0) return 0.00054858; // beta-
  if (z === 1 && a === 0) return 0.00054858; // beta+
  if (z === 0 && a === 0) return 0.0; // fotón gamma

  const key = `${z}-${a}`;
  if (ISOTOPE_MASSES[key] !== undefined) {
    return ISOTOPE_MASSES[key];
  }

  // Si Z o A son no físicos para núcleos normales
  if (a <= 0 || z <= 0 || z > a) {
    return a > 0 ? a : 0;
  }

  // Fórmula Semi-Empírica de Masas (Bethe-Weizsäcker)
  // Coeficientes en MeV:
  const a_v = 15.75;
  const a_s = 17.8;
  const a_c = 0.711;
  const a_a = 23.7;
  const a_p = 34.0; // término de apareamiento

  let delta = 0;
  const n = a - z;
  if (a % 2 !== 0) {
    delta = 0;
  } else if (z % 2 === 0 && n % 2 === 0) {
    delta = a_p / Math.pow(a, 0.75); // par-par: más ligado
  } else {
    delta = -a_p / Math.pow(a, 0.75); // impar-impar: menos ligado
  }

  const bindingEnergyMeV = (a_v * a)
    - (a_s * Math.pow(a, 2 / 3))
    - (a_c * (z * (z - 1)) / Math.cbrt(a))
    - (a_a * Math.pow(a - 2 * z, 2) / a)
    + delta;

  const bindingEnergyU = Math.max(0, bindingEnergyMeV) / 931.494;
  const mProtonU = 1.007825;
  const mNeutronU = 1.008665;
  const estMass = (z * mProtonU) + (n * mNeutronU) - bindingEnergyU;

  return Math.max(a * 0.99, estMass);
}

/**
 * Encuentra un elemento por su número atómico Z
 */
export function getElementByZ(z) {
  return ELEMENTS.find(e => e.z === z) || null;
}

/**
 * Encuentra un elemento por su símbolo
 */
export function getElementBySymbol(symbol) {
  if (!symbol) return null;
  const clean = symbol.trim().toLowerCase();
  return ELEMENTS.find(e => e.symbol.toLowerCase() === clean) || null;
}
