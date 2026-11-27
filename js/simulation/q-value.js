/**
 * Cálculo del Valor Q de una Reacción Nuclear
 * Basado en la fórmula de la presentación (slide 6):
 * Q = (mx + MX) - (my + MY)
 * Se calcula con masas en u, y luego: 1 u = 931.5 MeV
 */

import { getIsotopeMass } from '../elements-data.js';

export const CONVERSION_FACTOR_MEV = 931.5; // MeV / u (según presentación de FIME)
export const JOULES_PER_MEV = 1.602176634e-13; // J / MeV

export function calculateQValue(reactants, products) {
  if (!reactants || !products || reactants.length === 0 || products.length === 0) {
    return null;
  }

  // Si hay alguna incógnita, no se puede calcular masa exacta aún
  if (reactants.some(e => e.isUnknown) || products.some(e => e.isUnknown)) {
    return {
      hasUnknown: true,
      message: 'Resuelve la incógnita (?) para calcular el valor Q.'
    };
  }

  let totalMassInitial = 0;
  const initialDetails = reactants.map(item => {
    const unitMass = getIsotopeMass(item.z, item.a);
    const totalMass = unitMass * item.count;
    totalMassInitial += totalMass;
    return {
      symbol: item.symbol,
      name: item.name,
      z: item.z,
      a: item.a,
      count: item.count,
      unitMass,
      totalMass
    };
  });

  let totalMassFinal = 0;
  const finalDetails = products.map(item => {
    const unitMass = getIsotopeMass(item.z, item.a);
    const totalMass = unitMass * item.count;
    totalMassFinal += totalMass;
    return {
      symbol: item.symbol,
      name: item.name,
      z: item.z,
      a: item.a,
      count: item.count,
      unitMass,
      totalMass
    };
  });

  const deltaM = totalMassInitial - totalMassFinal; // en u
  const qMeV = deltaM * CONVERSION_FACTOR_MEV; // en MeV
  const qJoules = qMeV * JOULES_PER_MEV;

  let nature = '';
  let natureClass = '';
  let explanation = '';

  if (Math.abs(qMeV) < 1e-5) {
    nature = 'Isoenergética (Dispersión elástica)';
    natureClass = 'neutral';
    explanation = 'La masa total se mantiene idéntica; no hay liberación ni absorción neta de energía.';
  } else if (qMeV > 0) {
    nature = 'Exoérgica (Exotérmica) - Libera Energía';
    natureClass = 'exoergic';
    explanation = `La reacción libera +${qMeV.toFixed(3)} MeV (+${qJoules.toExponential(3)} J) de energía cinética en los productos y/o fotones gamma. Ocurre espontáneamente si se supera la barrera coulombiana.`;
  } else {
    nature = 'Endoérgica (Endotérmica) - Absorbe Energía';
    natureClass = 'endoergic';
    explanation = `La reacción absorbe ${Math.abs(qMeV).toFixed(3)} MeV de energía. No puede ocurrir espontáneamente; el proyectil debe tener al menos esta energía cinética mínima (energía umbral) para que la reacción suceda.`;
  }

  return {
    hasUnknown: false,
    totalMassInitial,
    totalMassFinal,
    deltaM,
    qMeV,
    qJoules,
    nature,
    natureClass,
    explanation,
    initialDetails,
    finalDetails
  };
}
