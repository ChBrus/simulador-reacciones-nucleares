/**
 * Motor de Reacciones Nucleares
 * Gestiona el estado de reactivos y productos, calcula balances de conservación (Z y A),
 * clasifica la reacción y genera la notación abreviada X(x, y)Y.
 */

import { PARTICLES, getElementByZ, getIsotopeMass } from '../elements-data.js';

export class ReactionEngine {
  constructor() {
    this.reactants = [];
    this.products = [];
    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
  }

  notify() {
    this.listeners.forEach(cb => cb(this.getState()));
  }

  /**
   * Crea un objeto de nucleido o partícula normalizado
   */
  createEntity({ z = 1, a = 1, symbol = '', name = '', count = 1, isParticle = false, particleId = null, isUnknown = false }) {
    let finalSymbol = symbol;
    let finalName = name;
    let finalIsParticle = isParticle;
    let finalParticleId = particleId;

    if (isUnknown) {
      return {
        id: 'ent_' + Math.random().toString(36).substr(2, 9),
        z: 0,
        a: 0,
        symbol: '?',
        name: 'Incógnita',
        count: 1,
        isParticle: false,
        particleId: null,
        isUnknown: true
      };
    }

    // Si coincide con partícula conocida
    const matchedParticle = PARTICLES.find(p => p.z === z && p.a === a);
    if (matchedParticle && (isParticle || !symbol || symbol === matchedParticle.symbol)) {
      finalSymbol = matchedParticle.symbol;
      finalName = matchedParticle.name;
      finalIsParticle = true;
      finalParticleId = matchedParticle.id;
    } else {
      const el = getElementByZ(z);
      if (el) {
        finalSymbol = el.symbol;
        finalName = el.name + `-${a}`;
      } else if (!finalSymbol) {
        finalSymbol = z > 0 ? `X` : 'n';
        finalName = `Elemento-${z}`;
      }
    }

    return {
      id: 'ent_' + Math.random().toString(36).substr(2, 9),
      z: parseInt(z, 10),
      a: parseInt(a, 10),
      symbol: finalSymbol,
      name: finalName,
      count: Math.max(1, parseInt(count, 10) || 1),
      isParticle: finalIsParticle,
      particleId: finalParticleId,
      isUnknown: false
    };
  }

  addReactant(data) {
    this.reactants.push(this.createEntity(data));
    this.notify();
  }

  addProduct(data) {
    this.products.push(this.createEntity(data));
    this.notify();
  }

  removeReactant(index) {
    if (this.reactants.length > 1) {
      this.reactants.splice(index, 1);
      this.notify();
    }
  }

  removeProduct(index) {
    if (this.products.length > 1) {
      this.products.splice(index, 1);
      this.notify();
    }
  }

  updateEntity(side, index, changes) {
    const list = side === 'reactants' ? this.reactants : this.products;
    if (!list[index]) return;

    const current = list[index];
    let newZ = changes.z !== undefined ? parseInt(changes.z, 10) : current.z;
    let newA = changes.a !== undefined ? parseInt(changes.a, 10) : current.a;
    let newCount = changes.count !== undefined ? Math.max(1, parseInt(changes.count, 10) || 1) : current.count;
    let newSymbol = changes.symbol !== undefined ? changes.symbol : current.symbol;
    let newIsUnknown = changes.isUnknown !== undefined ? changes.isUnknown : current.isUnknown;

    if (newIsUnknown) {
      list[index] = this.createEntity({ isUnknown: true });
    } else {
      // Auto-detección por Z
      const el = getElementByZ(newZ);
      const matchedParticle = PARTICLES.find(p => p.z === newZ && p.a === newA);

      let name = current.name;
      let isParticle = false;
      let particleId = null;

      if (matchedParticle) {
        newSymbol = matchedParticle.symbol;
        name = matchedParticle.name;
        isParticle = true;
        particleId = matchedParticle.id;
      } else if (el) {
        newSymbol = el.symbol;
        name = `${el.name}-${newA}`;
      }

      list[index] = {
        ...current,
        z: isNaN(newZ) ? 0 : newZ,
        a: isNaN(newA) ? 0 : newA,
        count: newCount,
        symbol: newSymbol,
        name: name,
        isParticle: isParticle,
        particleId: particleId,
        isUnknown: false
      };
    }

    this.notify();
  }

  /**
   * Invierte el orden de la reacción (intercambia reactivos y productos)
   */
  invert() {
    const temp = [...this.reactants];
    this.reactants = [...this.products];
    this.products = temp;
    this.notify();
  }

  /**
   * Resuelve automáticamente una incógnita '?' o balancea el lado faltante
   */
  solveUnknown() {
    // Buscar si hay algún elemento con isUnknown: true
    let unknownIndexReactants = this.reactants.findIndex(e => e.isUnknown);
    let unknownIndexProducts = this.products.findIndex(e => e.isUnknown);

    let sumZ_r = 0, sumA_r = 0;
    this.reactants.forEach(e => {
      if (!e.isUnknown) {
        sumZ_r += e.z * e.count;
        sumA_r += e.a * e.count;
      }
    });

    let sumZ_p = 0, sumA_p = 0;
    this.products.forEach(e => {
      if (!e.isUnknown) {
        sumZ_p += e.z * e.count;
        sumA_p += e.a * e.count;
      }
    });

    if (unknownIndexProducts !== -1) {
      const neededZ = sumZ_r - sumZ_p;
      const neededA = sumA_r - sumA_p;
      this.products[unknownIndexProducts] = this.createEntity({ z: neededZ, a: neededA });
      this.notify();
      return { success: true, side: 'products', z: neededZ, a: neededA };
    } else if (unknownIndexReactants !== -1) {
      const neededZ = sumZ_p - sumZ_r;
      const neededA = sumA_p - sumA_r;
      this.reactants[unknownIndexReactants] = this.createEntity({ z: neededZ, a: neededA });
      this.notify();
      return { success: true, side: 'reactants', z: neededZ, a: neededA };
    } else {
      // Si no hay incógnita explícita pero no está balanceada, añadir el nucleido faltante al lado derecho o izquierdo
      const deltaZ = sumZ_r - sumZ_p;
      const deltaA = sumA_r - sumA_p;

      if (deltaZ === 0 && deltaA === 0) {
        return { success: false, message: 'La reacción ya se encuentra perfectamente balanceada.' };
      }

      if (deltaA > 0 || deltaZ > 0) {
        // Falta en productos
        this.addProduct(this.createEntity({ z: deltaZ, a: deltaA }));
        return { success: true, side: 'products', z: deltaZ, a: deltaA };
      } else {
        // Falta en reactivos
        this.addReactant(this.createEntity({ z: -deltaZ, a: -deltaA }));
        return { success: true, side: 'reactants', z: -deltaZ, a: -deltaA };
      }
    }
  }

  /**
   * Obtiene la notación abreviada X(x, y)Y según slide 4 del PDF
   * X: blanco (núcleo blanco, el más pesado de los reactivos)
   * x: proyectil / bala (el más ligero de los reactivos)
   * y: partícula emitida / producto (el más ligero de los productos)
   * Y: nuevo núcleo residual (el más pesado de los productos)
   */
  getShortNotation() {
    if (this.reactants.length !== 2 || this.products.length !== 2) {
      return null;
    }

    if (this.reactants.some(e => e.isUnknown) || this.products.some(e => e.isUnknown)) {
      return null;
    }

    // Ordenar reactivos por masa (A y luego Z): blanco (X) mayor, bala (x) menor
    const sortedReactants = [...this.reactants].sort((a, b) => (b.a - a.a) || (b.z - a.z));
    const X = sortedReactants[0];
    const x = sortedReactants[1];

    // Ordenar productos por masa: nuevo núcleo (Y) mayor, partícula (y) menor
    const sortedProducts = [...this.products].sort((a, b) => (b.a - a.a) || (b.z - a.z));
    const Y = sortedProducts[0];
    const y = sortedProducts[1];

    const formatParticleShort = (ent) => {
      if (ent.symbol === 'α' || (ent.z === 2 && ent.a === 4)) return 'α';
      if (ent.symbol === 'p' || (ent.z === 1 && ent.a === 1)) return 'p';
      if (ent.symbol === 'n' || (ent.z === 0 && ent.a === 1)) return 'n';
      if (ent.symbol === 'd' || (ent.z === 1 && ent.a === 2)) return 'd';
      if (ent.symbol === 't' || (ent.z === 1 && ent.a === 3)) return 't';
      if (ent.symbol === 'γ' || (ent.z === 0 && ent.a === 0)) return 'γ';
      return `${ent.symbol}-${ent.a}`;
    };

    return {
      target: `²${X.a > 9 ? X.a : '⁰' + X.a}${X.symbol}`, // representación visual
      targetObj: X,
      projectile: formatParticleShort(x),
      projectileObj: x,
      emitted: formatParticleShort(y),
      emittedObj: y,
      residual: `²${Y.a > 9 ? Y.a : '⁰' + Y.a}${Y.symbol}`,
      residualObj: Y,
      fullNotation: `${formatNuclearLaTeX(X.z, X.a, X.symbol)} (${formatParticleShort(x)}, ${formatParticleShort(y)}) ${formatNuclearLaTeX(Y.z, Y.a, Y.symbol)}`,
      displayText: `${formatSupSub(X.a, X.z)}${X.symbol} (${formatParticleShort(x)}, ${formatParticleShort(y)}) ${formatSupSub(Y.a, Y.z)}${Y.symbol}`,
      spokenText: `"${X.name} bombardeado con ${x.name}, emite ${y.name} y produce ${Y.name}"`
    };
  }

  /**
   * Determina el tipo de reacción según la presentación (slide 2)
   */
  classifyReaction() {
    if (this.reactants.length === 0 || this.products.length === 0) return '';
    if (this.reactants.some(e => e.isUnknown) || this.products.some(e => e.isUnknown)) {
      return 'Reacción con incógnita por resolver';
    }

    // Buscar si hay transmutación (cambio de Z en el núcleo principal)
    const maxReactant = [...this.reactants].sort((a, b) => b.a - a.a)[0];
    const maxProduct = [...this.products].sort((a, b) => b.a - a.a)[0];

    if (!maxReactant || !maxProduct) return '';

    if (maxReactant.z === maxProduct.z) {
      if (maxReactant.a !== maxProduct.a) {
        return `Produce un isótopo del elemento original (${maxProduct.symbol}-${maxProduct.a}, mismo Z = ${maxProduct.z})`;
      } else {
        return 'Dispersión o interacción sin cambio neto';
      }
    } else {
      return `Transmutación nuclear: Cambio en el número atómico (de Z = ${maxReactant.z} [${maxReactant.symbol}] a Z = ${maxProduct.z} [${maxProduct.symbol}])`;
    }
  }

  getState() {
    let sumZ_r = 0, sumA_r = 0;
    this.reactants.forEach(e => {
      sumZ_r += (e.isUnknown ? 0 : e.z) * e.count;
      sumA_r += (e.isUnknown ? 0 : e.a) * e.count;
    });

    let sumZ_p = 0, sumA_p = 0;
    this.products.forEach(e => {
      sumZ_p += (e.isUnknown ? 0 : e.z) * e.count;
      sumA_p += (e.isUnknown ? 0 : e.a) * e.count;
    });

    const hasUnknown = this.reactants.some(e => e.isUnknown) || this.products.some(e => e.isUnknown);
    const isBalancedZ = !hasUnknown && sumZ_r === sumZ_p;
    const isBalancedA = !hasUnknown && sumA_r === sumA_p;
    const isBalanced = isBalancedZ && isBalancedA;

    return {
      reactants: [...this.reactants],
      products: [...this.products],
      sumZ_r,
      sumA_r,
      sumZ_p,
      sumA_p,
      deltaZ: sumZ_r - sumZ_p,
      deltaA: sumA_r - sumA_p,
      isBalancedZ,
      isBalancedA,
      isBalanced,
      hasUnknown,
      shortNotation: this.getShortNotation(),
      classification: this.classifyReaction()
    };
  }

  loadReaction(reactantsData, productsData) {
    this.reactants = reactantsData.map(d => this.createEntity(d));
    this.products = productsData.map(d => this.createEntity(d));
    this.notify();
  }
}

function formatSupSub(a, z) {
  const supers = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const subs = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '-': '₋' };
  const aStr = String(a).split('').map(c => supers[c] || c).join('');
  const zStr = String(z).split('').map(c => subs[c] || c).join('');
  return `${aStr}${zStr}`;
}

function formatNuclearLaTeX(z, a, symbol) {
  return `^{${a}}_{${z}}\\text{${symbol}}`;
}
