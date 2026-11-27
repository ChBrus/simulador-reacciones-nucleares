/**
 * Ejemplos y Problemas de Clase
 * Basados directamente en el archivo "Equipo 3.pdf" de la presentación de FIME
 */

export const PRESET_PROBLEMS = [
  {
    id: 'prob-1',
    category: 'Problemas de Clase (PDF)',
    title: 'Problema 1: Completar reacción (Rutherford 1919)',
    description: '¹⁴₇N + ⁴₂He → ¹₁H + ? (Primera transmutación artificial inducida por Rutherford).',
    solutionText: 'Conservación A: 14 + 4 - 1 = 17 | Conservación Z: 7 + 2 - 1 = 8. Resultado: ¹⁷₈O (Oxígeno-17)',
    reactants: [
      { z: 7, a: 14, symbol: 'N', name: 'Nitrógeno-14', count: 1 },
      { z: 2, a: 4, symbol: 'α', name: 'Partícula Alfa', count: 1, isParticle: true }
    ],
    products: [
      { z: 1, a: 1, symbol: 'p', name: 'Protón', count: 1, isParticle: true },
      { isUnknown: true }
    ]
  },
  {
    id: 'prob-2',
    category: 'Problemas de Clase (PDF)',
    title: 'Problema 2: Identificar la bala (proyectil)',
    description: '¹⁰₅B + ? → ¹³₆C + ¹₁H. Se bombardea Boro-10 para producir Carbono-13 y un protón.',
    solutionText: 'Conservación A: 13 + 1 - 10 = 4 | Conservación Z: 6 + 1 - 5 = 2. Bala: ⁴₂He (Partícula Alfa, α). Forma: ¹⁰₅B(α, p)¹³₆C',
    reactants: [
      { z: 5, a: 10, symbol: 'B', name: 'Boro-10', count: 1 },
      { isUnknown: true }
    ],
    products: [
      { z: 6, a: 13, symbol: 'C', name: 'Carbono-13', count: 1 },
      { z: 1, a: 1, symbol: 'p', name: 'Protón', count: 1, isParticle: true }
    ]
  },
  {
    id: 'prob-3',
    category: 'Problemas de Clase (PDF)',
    title: 'Problema 3: Escribir en forma abreviada',
    description: '²⁷₁₃Al + ¹₀n → ²⁴₁₁Na + ⁴₂He. Blanco: Al-27, Bala: neutrón, Producto emitido: alfa, Núcleo residual: Na-24.',
    solutionText: 'Forma abreviada X(x, y)Y: ²⁷₁₃Al (n, α) ²⁴₁₁Na',
    reactants: [
      { z: 13, a: 27, symbol: 'Al', name: 'Aluminio-27', count: 1 },
      { z: 0, a: 1, symbol: 'n', name: 'Neutrón', count: 1, isParticle: true }
    ],
    products: [
      { z: 11, a: 24, symbol: 'Na', name: 'Sodio-24', count: 1 },
      { z: 2, a: 4, symbol: 'α', name: 'Partícula Alfa', count: 1, isParticle: true }
    ]
  },
  {
    id: 'prob-4',
    category: 'Problemas de Clase (PDF)',
    title: 'Problema 4: Completar a partir de forma abreviada',
    description: '²⁷₁₃Al (α, n) Y. Aluminio-27 bombardeado con alfa emite neutrón y produce nuevo núcleo Y.',
    solutionText: 'A: 27 + 4 - 1 = 30 | Z: 13 + 2 - 0 = 15. Resultado: Y = ³⁰₁₅P (Fósforo-30)',
    reactants: [
      { z: 13, a: 27, symbol: 'Al', name: 'Aluminio-27', count: 1 },
      { z: 2, a: 4, symbol: 'α', name: 'Partícula Alfa', count: 1, isParticle: true }
    ],
    products: [
      { z: 0, a: 1, symbol: 'n', name: 'Neutrón', count: 1, isParticle: true },
      { isUnknown: true }
    ]
  },
  {
    id: 'prob-5',
    category: 'Problemas de Clase (PDF)',
    title: 'Problema 5: ¿Cambia el elemento o es un isótopo?',
    description: '¹⁶₈O (d, p) ¹⁷₈O. Oxígeno-16 bombardeado con deuterón emite un protón y produce O-17.',
    solutionText: 'Z inicial: 8 + 1 = 9 | Z final: 8 + 1 = 9. El nuevo núcleo tiene Z = 8 (igual que el inicial), por lo tanto produce un ISÓTOPO del oxígeno.',
    reactants: [
      { z: 8, a: 16, symbol: 'O', name: 'Oxígeno-16', count: 1 },
      { z: 1, a: 2, symbol: 'd', name: 'Deuterón', count: 1, isParticle: true }
    ],
    products: [
      { z: 1, a: 1, symbol: 'p', name: 'Protón', count: 1, isParticle: true },
      { z: 8, a: 17, symbol: 'O', name: 'Oxígeno-17', count: 1 }
    ]
  },
  {
    id: 'fusion-dt',
    category: 'Reacciones Famosas',
    title: 'Fusión Nuclear Deuterio - Tritio (D-T)',
    description: '²₁H + ³₁H → ⁴₂He + ¹₀n + 17.6 MeV. La reacción energética base de las futuras plantas de fusión (ITER, Tokamak).',
    solutionText: 'Exoérgica con liberación récord de 17.59 MeV por reacción.',
    reactants: [
      { z: 1, a: 2, symbol: 'd', name: 'Deuterón (H-2)', count: 1, isParticle: true },
      { z: 1, a: 3, symbol: 't', name: 'Tritón (H-3)', count: 1, isParticle: true }
    ],
    products: [
      { z: 2, a: 4, symbol: 'α', name: 'Helio-4 (Alfa)', count: 1, isParticle: true },
      { z: 0, a: 1, symbol: 'n', name: 'Neutrón', count: 1, isParticle: true }
    ]
  },
  {
    id: 'fission-u235',
    category: 'Reacciones Famosas',
    title: 'Fisión Nuclear del Uranio-235',
    description: '²³⁵₉₂U + ¹₀n → ¹⁴¹₅₆Ba + ⁹²₃₆Kr + 3 ¹₀n + ~200 MeV. Fisión clásica inducida por neutrones térmicos.',
    solutionText: 'Genera 3 neutrones secundarios que mantienen la reacción en cadena.',
    reactants: [
      { z: 92, a: 235, symbol: 'U', name: 'Uranio-235', count: 1 },
      { z: 0, a: 1, symbol: 'n', name: 'Neutrón', count: 1, isParticle: true }
    ],
    products: [
      { z: 56, a: 141, symbol: 'Ba', name: 'Bario-141', count: 1 },
      { z: 36, a: 92, symbol: 'Kr', name: 'Kriptón-92', count: 1 },
      { z: 0, a: 1, symbol: 'n', name: 'Neutrón', count: 3, isParticle: true }
    ]
  }
];
