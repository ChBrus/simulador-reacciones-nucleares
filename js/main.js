/**
 * Main Application Controller
 * Simulador de Reacciones Nucleares - Física Moderna FIME
 */

import { ELEMENTS, PARTICLES, getElementByZ, getElementBySymbol } from './elements-data.js';
import { ReactionEngine } from './simulation/reaction-engine.js';
import { calculateQValue } from './simulation/q-value.js';
import { PRESET_PROBLEMS } from './simulation/examples.js';
import { ReactionCanvas } from './canva/reaction-canvas.js';

// Instancias globales
const engine = new ReactionEngine();
let reactionCanvas = null;

// Referencias a elementos del DOM
const reactantsListEl = document.getElementById('reactants-list');
const productsListEl = document.getElementById('products-list');
const reactantsBadgeEl = document.getElementById('reactants-summary-badge');
const productsBadgeEl = document.getElementById('products-summary-badge');

const overallStatusBadge = document.getElementById('overall-status-badge');
const chargeStatusBadge = document.getElementById('charge-status-badge');
const massNumStatusBadge = document.getElementById('mass-num-status-badge');
const classificationText = document.getElementById('reaction-classification-text');
const classificationBox = document.getElementById('reaction-classification-box');

const qValueNumber = document.getElementById('q-value-number');
const qNatureBadge = document.getElementById('q-nature-badge');
const mInitialVal = document.getElementById('m-initial-val');
const mFinalVal = document.getElementById('m-final-val');
const qExplanationText = document.getElementById('q-explanation-text');

const shortNotationText = document.getElementById('short-notation-text');
const notTarget = document.getElementById('not-target');
const notBullet = document.getElementById('not-bullet');
const notEmitted = document.getElementById('not-emitted');
const notResidual = document.getElementById('not-residual');
const spokenNotationText = document.getElementById('spoken-notation-text');

// Modal de Tabla Periódica
const periodicModal = document.getElementById('periodic-modal');
const periodicGrid = document.getElementById('periodic-grid');
const elementSearch = document.getElementById('element-search');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnSelectElement = document.getElementById('btn-select-element');
const previewSymbol = document.getElementById('preview-symbol');
const previewName = document.getElementById('preview-name');
const previewZ = document.getElementById('preview-z');
const previewA = document.getElementById('preview-a');
const previewMass = document.getElementById('preview-mass');
const previewCat = document.getElementById('preview-cat');

// Modal de Equipo
const teamModal = document.getElementById('team-modal');
const btnTeamInfo = document.getElementById('btn-team-info');
const btnCloseTeam = document.getElementById('btn-close-team');
const btnCloseTeamBtn = document.getElementById('btn-close-team-btn');

// Selector de objetivos para modal
let activeModalTarget = null; // { side: 'reactants' | 'products', index: number }
let selectedElementData = ELEMENTS[0]; // Hidrógeno por defecto

// =============================================================================
// INICIALIZACIÓN
// =============================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Canvas
  const canvasEl = document.getElementById('reaction-canvas');
  reactionCanvas = new ReactionCanvas(canvasEl);

  // Suscribirse a cambios del motor
  engine.subscribe(onReactionStateChanged);

  // Construir la cuadrícula de la tabla periódica
  buildPeriodicTable();

  // Configurar escuchadores de eventos
  setupEventListeners();

  // Cargar Problema 1 de la presentación por defecto (Rutherford 1919)
  loadPreset('prob-1');
});

// =============================================================================
// RENDERIZADO DEL ESTADO DE LA REACCIÓN
// =============================================================================
function onReactionStateChanged(state) {
  // 1. Renderizar lista de reactivos
  renderEntityList(reactantsListEl, state.reactants, 'reactants');
  reactantsBadgeEl.textContent = `ΣZ: ${state.sumZ_r} | ΣA: ${state.sumA_r}`;

  // 2. Renderizar lista de productos
  renderEntityList(productsListEl, state.products, 'products');
  productsBadgeEl.textContent = `ΣZ: ${state.sumZ_p} | ΣA: ${state.sumA_p}`;

  // 3. Verificaciones de Conservación
  if (state.hasUnknown) {
    overallStatusBadge.textContent = '? Incógnita pendiente';
    overallStatusBadge.className = 'badge badge-amber';

    chargeStatusBadge.textContent = `${state.sumZ_r} vs ${state.sumZ_p} (?)`;
    chargeStatusBadge.className = 'conservation-badge badge-amber';

    massNumStatusBadge.textContent = `${state.sumA_r} vs ${state.sumA_p} (?)`;
    massNumStatusBadge.className = 'conservation-badge badge-amber';
  } else if (state.isBalanced) {
    overallStatusBadge.textContent = '✓ Reacción Balanceada';
    overallStatusBadge.className = 'badge badge-success';

    chargeStatusBadge.textContent = `${state.sumZ_r} = ${state.sumZ_p} ✓`;
    chargeStatusBadge.className = 'conservation-badge badge-success';

    massNumStatusBadge.textContent = `${state.sumA_r} = ${state.sumA_p} ✓`;
    massNumStatusBadge.className = 'conservation-badge badge-success';
  } else {
    overallStatusBadge.textContent = '✗ No Balanceada';
    overallStatusBadge.className = 'badge badge-danger';

    chargeStatusBadge.textContent = `${state.sumZ_r} ≠ ${state.sumZ_p} (ΔZ = ${state.deltaZ})`;
    chargeStatusBadge.className = `conservation-badge ${state.isBalancedZ ? 'badge-success' : 'badge-danger'}`;

    massNumStatusBadge.textContent = `${state.sumA_r} ≠ ${state.sumA_p} (ΔA = ${state.deltaA})`;
    massNumStatusBadge.className = `conservation-badge ${state.isBalancedA ? 'badge-success' : 'badge-danger'}`;
  }

  // 4. Clasificación
  classificationText.textContent = state.classification || 'Reacción nuclear definida por el usuario.';

  // 5. Cálculo del Valor Q
  const qData = calculateQValue(state.reactants, state.products);
  if (qData) {
    if (qData.hasUnknown) {
      qValueNumber.textContent = '? MeV';
      qValueNumber.className = 'q-value-number neutral';
      qNatureBadge.textContent = 'Pendiente';
      qNatureBadge.className = 'badge badge-amber';
      mInitialVal.textContent = '-';
      mFinalVal.textContent = '-';
      qExplanationText.textContent = qData.message;
      qExplanationText.className = 'q-explanation';
    } else {
      const sign = qData.qMeV > 0 ? '+' : '';
      qValueNumber.textContent = `${sign}${qData.qMeV.toFixed(3)} MeV`;
      qValueNumber.className = `q-value-number ${qData.natureClass}`;

      qNatureBadge.textContent = qData.qMeV > 0 ? 'Exoérgica' : (qData.qMeV < 0 ? 'Endoérgica' : 'Elástica');
      qNatureBadge.className = `badge ${qData.qMeV > 0 ? 'badge-success' : (qData.qMeV < 0 ? 'badge-danger' : 'badge-info')}`;

      mInitialVal.textContent = `${qData.totalMassInitial.toFixed(5)} u`;
      mFinalVal.textContent = `${qData.totalMassFinal.toFixed(5)} u`;

      qExplanationText.textContent = qData.explanation;
      qExplanationText.className = `q-explanation ${qData.natureClass}`;
    }
  }

  // 6. Notación Abreviada X(x, y)Y
  if (state.shortNotation) {
    shortNotationText.textContent = state.shortNotation.displayText;
    notTarget.textContent = `${state.shortNotation.targetObj.name}`;
    notBullet.textContent = `${state.shortNotation.projectileObj.name} (${state.shortNotation.projectile})`;
    notEmitted.textContent = `${state.shortNotation.emittedObj.name} (${state.shortNotation.emitted})`;
    notResidual.textContent = `${state.shortNotation.residualObj.name}`;
    spokenNotationText.textContent = state.shortNotation.spokenText;
  } else {
    shortNotationText.textContent = 'X (x, y) Y';
    notTarget.textContent = 'Solo aplica a reacciones con 2 reactivos y 2 productos sin incógnitas.';
    notBullet.textContent = '-';
    notEmitted.textContent = '-';
    notResidual.textContent = '-';
    spokenNotationText.textContent = '';
  }

  // 7. Actualizar Canvas
  if (reactionCanvas) {
    reactionCanvas.setReaction(state.reactants, state.products);
  }
}

/**
 * Renderiza la lista visual de nucleidos en un lado
 */
function renderEntityList(container, entities, side) {
  container.innerHTML = '';

  entities.forEach((entity, index) => {
    const card = document.createElement('div');
    card.className = `entity-card ${entity.isUnknown ? 'is-unknown' : ''}`;

    if (entity.isUnknown) {
      card.innerHTML = `
        <div class="symbol-button" style="background: rgba(168, 85, 247, 0.2); border-color: var(--violet-quantum); color: #e0aaff;">
          ?
        </div>
        <div class="entity-info">
          <div class="entity-name" style="color: #e0aaff;">Incógnita Nuclear (?)</div>
          <div class="entity-meta">Haz clic en 'Resolver Incógnita' o selecciona un elemento</div>
        </div>
        <div class="entity-controls">
          <button class="entity-btn entity-btn-table" title="Reemplazar por elemento de la Tabla">⚛</button>
          ${entities.length > 1 ? `<button class="entity-btn entity-btn-delete" title="Eliminar">&times;</button>` : ''}
        </div>
      `;

      card.querySelector('.entity-btn-table').addEventListener('click', () => {
        openPeriodicModal(side, index);
      });
      card.querySelector('.symbol-button').addEventListener('click', () => {
        openPeriodicModal(side, index);
      });
      const delBtn = card.querySelector('.entity-btn-delete');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          if (side === 'reactants') engine.removeReactant(index);
          else engine.removeProduct(index);
        });
      }

      container.appendChild(card);
      return;
    }

    // Input de formato estándar: A arriba, Z abajo
    card.innerHTML = `
      <div class="nuclear-notation-inputs">
        <input type="number" class="nuclear-input nuclear-input-a" value="${entity.a}" title="Número Másico (A = Protones + Neutrones)" min="0" max="350">
        <input type="number" class="nuclear-input nuclear-input-z" value="${entity.z}" title="Número Atómico / Protones (Z)" min="-1" max="118">
      </div>
      <button class="symbol-button" title="Abrir Tabla Periódica">${entity.symbol}</button>
      <div class="entity-info">
        <div class="entity-name">${entity.name}</div>
        <div class="entity-meta">
          p⁺: ${entity.z} | n⁰: ${Math.max(0, entity.a - entity.z)}
          ${entity.count > 1 ? `<span class="badge badge-info" style="margin-left: 4px;">x${entity.count}</span>` : ''}
        </div>
      </div>
      <div class="entity-controls">
        <button class="entity-btn entity-btn-table" title="Seleccionar en Tabla Periódica">⚛</button>
        ${entities.length > 1 ? `<button class="entity-btn entity-btn-delete" title="Eliminar">&times;</button>` : ''}
      </div>
    `;

    // Eventos de inputs A y Z
    const inputA = card.querySelector('.nuclear-input-a');
    const inputZ = card.querySelector('.nuclear-input-z');

    inputA.addEventListener('change', (e) => {
      engine.updateEntity(side, index, { a: e.target.value });
    });

    inputZ.addEventListener('change', (e) => {
      engine.updateEntity(side, index, { z: e.target.value });
    });

    // Abrir tabla periódica
    card.querySelector('.symbol-button').addEventListener('click', () => {
      openPeriodicModal(side, index);
    });
    card.querySelector('.entity-btn-table').addEventListener('click', () => {
      openPeriodicModal(side, index);
    });

    // Eliminar
    const delBtn = card.querySelector('.entity-btn-delete');
    if (delBtn) {
      delBtn.addEventListener('click', () => {
        if (side === 'reactants') engine.removeReactant(index);
        else engine.removeProduct(index);
      });
    }

    container.appendChild(card);
  });
}

// =============================================================================
// MODAL DE TABLA PERIÓDICA
// =============================================================================
function buildPeriodicTable() {
  periodicGrid.innerHTML = '';

  // Distribuir elementos periódicos de 1 a 118
  // Las filas normales son periodos 1 a 7, columnas 1 a 18
  ELEMENTS.forEach(el => {
    const cell = document.createElement('div');
    cell.className = `element-cell cat-${el.category}`;
    cell.dataset.z = el.z;

    // Calcular posición en el grid
    let gridRow = el.period;
    let gridCol = el.group;

    // Ajustar lantánidos (Z 57-71) y actínidos (Z 89-103) para colocarlos en filas separadas
    if (el.z >= 57 && el.z <= 71) {
      gridRow = 9;
      gridCol = (el.z - 57) + 3; // de col 3 a 17
    } else if (el.z >= 89 && el.z <= 103) {
      gridRow = 10;
      gridCol = (el.z - 89) + 3;
    }

    cell.style.gridRow = gridRow;
    cell.style.gridColumn = gridCol;

    cell.innerHTML = `
      <div class="cell-z">${el.z}</div>
      <div class="cell-symbol">${el.symbol}</div>
      <div class="cell-name">${el.name}</div>
    `;

    cell.addEventListener('click', () => {
      selectElementInGrid(el);
    });

    periodicGrid.appendChild(cell);
  });

  // Espaciadores visuales para lantánidos / actínidos
  const spacer = document.createElement('div');
  spacer.className = 'periodic-spacer';
  spacer.style.gridRow = '8';
  periodicGrid.appendChild(spacer);
}

function selectElementInGrid(elementData) {
  selectedElementData = elementData;

  // Actualizar clase selected en celdas
  document.querySelectorAll('.element-cell').forEach(c => {
    c.classList.toggle('selected', c.dataset.z == elementData.z);
  });

  // Actualizar previsualización en el footer
  previewSymbol.textContent = elementData.symbol;
  previewName.textContent = elementData.name;
  previewZ.textContent = elementData.z;
  previewA.textContent = elementData.commonA || elementData.a || elementData.z * 2;
  previewMass.textContent = `${elementData.mass} u`;

  const catNames = {
    'alkali': 'Metal Alcalino',
    'alkaline-earth': 'Alcalinotérreo',
    'transition': 'Metal de Transición',
    'post-transition': 'Metal del Bloque p',
    'metalloid': 'Metaloide',
    'nonmetal': 'No Metal',
    'halogen': 'Halógeno',
    'noble-gas': 'Gas Noble',
    'lanthanide': 'Lantánido',
    'actinide': 'Actínido'
  };
  previewCat.textContent = catNames[elementData.category] || elementData.category || 'Elemento';
}

function openPeriodicModal(side, index) {
  activeModalTarget = { side, index };
  periodicModal.classList.add('open');

  // Si ya tiene un elemento asignado, seleccionarlo en la cuadrícula
  const currentEntity = (side === 'reactants' ? engine.reactants : engine.products)[index];
  if (currentEntity && currentEntity.z > 0) {
    const el = getElementByZ(currentEntity.z);
    if (el) selectElementInGrid(el);
  } else {
    selectElementInGrid(ELEMENTS[0]);
  }
}

function closePeriodicModal() {
  periodicModal.classList.remove('open');
  activeModalTarget = null;
}

function applySelectedElement() {
  if (!activeModalTarget || !selectedElementData) return;

  const { side, index } = activeModalTarget;
  engine.updateEntity(side, index, {
    z: selectedElementData.z,
    a: selectedElementData.commonA || selectedElementData.a || Math.round(selectedElementData.mass),
    symbol: selectedElementData.symbol,
    name: selectedElementData.name,
    isParticle: selectedElementData.isParticle || false,
    particleId: selectedElementData.particleId || null,
    isUnknown: false
  });

  closePeriodicModal();
}

function selectParticleChip(particleId) {
  const p = PARTICLES.find(part => part.id === particleId);
  if (!p) return;

  selectedElementData = {
    z: p.z,
    a: p.a,
    commonA: p.a,
    symbol: p.symbol,
    name: p.name,
    mass: p.mass,
    isParticle: true,
    particleId: p.id,
    category: 'nonmetal'
  };

  previewSymbol.textContent = p.symbol;
  previewName.textContent = p.name;
  previewZ.textContent = p.z;
  previewA.textContent = p.a;
  previewMass.textContent = `${p.mass} u`;
  previewCat.textContent = `Partícula Subatómica (${p.desc})`;

  // Si se hace clic directamente en una partícula rápida, aplicarla inmediatamente
  applySelectedElement();
}

// Búsqueda en tabla periódica
function filterPeriodicTable(query) {
  const q = query.trim().toLowerCase();
  const cells = periodicGrid.querySelectorAll('.element-cell');

  cells.forEach(cell => {
    const z = cell.dataset.z;
    const el = getElementByZ(parseInt(z, 10));
    if (!el) return;

    const matches = !q || 
      el.symbol.toLowerCase().includes(q) || 
      el.name.toLowerCase().includes(q) || 
      String(el.z) === q;

    cell.style.opacity = matches ? '1' : '0.15';
    cell.style.pointerEvents = matches ? 'auto' : 'none';
  });
}

// =============================================================================
// PRESETS Y PROBLEMAS DE LA PRESENTACIÓN
// =============================================================================
function loadPreset(problemId) {
  const prob = PRESET_PROBLEMS.find(p => p.id === problemId);
  if (!prob) return;

  engine.loadReaction(prob.reactants, prob.products);
}

// =============================================================================
// CONFIGURACIÓN DE LISTENERS
// =============================================================================
function setupEventListeners() {
  // Botones de añadir nucleidos
  document.getElementById('btn-add-reactant').addEventListener('click', () => {
    engine.addReactant({ z: 1, a: 1, symbol: 'p', name: 'Protón', isParticle: true });
  });

  document.getElementById('btn-add-product').addEventListener('click', () => {
    engine.addProduct({ z: 1, a: 1, symbol: 'p', name: 'Protón', isParticle: true });
  });

  // Invertir reacción
  document.getElementById('btn-swap-reaction').addEventListener('click', () => {
    engine.invert();
  });
  document.getElementById('btn-swap-sides-top').addEventListener('click', () => {
    engine.invert();
  });

  // Resolver incógnita
  document.getElementById('btn-solve-unknown').addEventListener('click', () => {
    const res = engine.solveUnknown();
    if (!res.success && res.message) {
      alert(res.message);
    }
  });

  // Añadir incógnita
  document.getElementById('btn-add-unknown').addEventListener('click', () => {
    engine.addProduct({ isUnknown: true });
  });

  // Selector de Presets
  const presetSelector = document.getElementById('preset-selector');
  presetSelector.addEventListener('change', (e) => {
    loadPreset(e.target.value);
  });

  // Controles del Canvas
  document.getElementById('btn-animate-reaction').addEventListener('click', () => {
    reactionCanvas.startReactionAnimation();
  });

  const pauseBtn = document.getElementById('btn-pause-canvas');
  pauseBtn.addEventListener('click', () => {
    const paused = reactionCanvas.togglePause();
    pauseBtn.innerHTML = paused ? 
      `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg> Reanudar` : 
      `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg> Pausar`;
  });

  document.getElementById('btn-reset-canvas').addEventListener('click', () => {
    reactionCanvas.resetAnimation();
  });

  document.getElementById('toggle-electrons').addEventListener('change', (e) => {
    reactionCanvas.showElectrons = e.target.checked;
  });

  document.getElementById('speed-selector').addEventListener('change', (e) => {
    reactionCanvas.setSpeed(parseFloat(e.target.value));
  });

  // Modal Tabla Periódica
  btnCloseModal.addEventListener('click', closePeriodicModal);
  btnSelectElement.addEventListener('click', applySelectedElement);

  periodicModal.addEventListener('click', (e) => {
    if (e.target === periodicModal) closePeriodicModal();
  });

  elementSearch.addEventListener('input', (e) => {
    filterPeriodicTable(e.target.value);
  });

  // Chips de partículas
  document.querySelectorAll('.particle-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      selectParticleChip(chip.dataset.particle);
    });
  });

  // Modal Equipo
  btnTeamInfo.addEventListener('click', () => {
    teamModal.classList.add('open');
  });
  btnCloseTeam.addEventListener('click', () => {
    teamModal.classList.remove('open');
  });
  btnCloseTeamBtn.addEventListener('click', () => {
    teamModal.classList.remove('open');
  });
  teamModal.addEventListener('click', (e) => {
    if (e.target === teamModal) teamModal.classList.remove('open');
  });

  // Atajos de teclado: Escape cierra modales
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closePeriodicModal();
      teamModal.classList.remove('open');
    }
  });
}
