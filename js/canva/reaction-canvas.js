/**
 * Canvas Visualizer para Reacciones Nucleares
 * Orquesta la animación de los núcleos interactivos, los signos de suma (+),
 * la flecha de reacción (→), y la animación cinemática de colisión/fusión.
 */

import { VisualAtom } from './visual-nucleus.js';

export class ReactionCanvas {
  constructor(canvasElement) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');

    this.reactants = [];
    this.products = [];

    this.visualReactants = [];
    this.visualProducts = [];

    // Opciones y estado
    this.showElectrons = true;
    this.speed = 1.0;
    this.isPaused = false;

    // Estado cinemático de la animación
    // 'idle' | 'colliding' | 'flash' | 'separating'
    this.animState = 'idle';
    this.animProgress = 0; // 0 a 1
    this.flashRadius = 0;
    this.shockwaves = [];

    this.width = 800;
    this.height = 360;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.lastTime = performance.now();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Ancho dinámico según contenedor, alto adaptable
    this.width = Math.max(640, rect.width || 800);
    this.height = Math.max(340, Math.min(460, window.innerHeight * 0.45));

    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.scale(dpr, dpr);
  }

  setReaction(reactants, products) {
    this.reactants = reactants;
    this.products = products;

    this.visualReactants = reactants.map(r => new VisualAtom(r));
    this.visualProducts = products.map(p => new VisualAtom(p));

    // Si estábamos a mitad de una animación, reiniciar a idle suavemente
    if (this.animState !== 'idle') {
      this.animState = 'idle';
      this.animProgress = 0;
    }
  }

  startReactionAnimation() {
    this.animState = 'colliding';
    this.animProgress = 0;
    this.flashRadius = 0;
    this.shockwaves = [];
  }

  resetAnimation() {
    this.animState = 'idle';
    this.animProgress = 0;
    this.flashRadius = 0;
    this.shockwaves = [];
  }

  togglePause() {
    this.isPaused = !this.isPaused;
    return this.isPaused;
  }

  toggleElectrons() {
    this.showElectrons = !this.showElectrons;
    return this.showElectrons;
  }

  setSpeed(speedMultiplier) {
    this.speed = speedMultiplier;
  }

  loop(currentTime) {
    requestAnimationFrame(this.loop);

    const deltaTime = Math.min(50, currentTime - this.lastTime) * 0.06 * this.speed;
    this.lastTime = currentTime;

    if (!this.isPaused) {
      this.update(deltaTime);
    }
    this.render();
  }

  update(deltaTime) {
    // Actualizar rotaciones atómicas
    this.visualReactants.forEach(a => a.updateAnimation(deltaTime));
    this.visualProducts.forEach(a => a.updateAnimation(deltaTime));

    // Actualizar máquina de estados de animación
    if (this.animState === 'colliding') {
      this.animProgress += 0.015 * deltaTime;
      if (this.animProgress >= 1) {
        this.animState = 'flash';
        this.animProgress = 0;
        this.flashRadius = 5;
        // Generar ondas de choque
        this.shockwaves = [
          { r: 5, maxR: 120, alpha: 0.9, speed: 4.5 },
          { r: 1, maxR: 180, alpha: 0.6, speed: 6.0 }
        ];
      }
    } else if (this.animState === 'flash') {
      this.flashRadius += 6 * deltaTime;
      this.shockwaves.forEach(sw => {
        sw.r += sw.speed * deltaTime;
        sw.alpha = Math.max(0, 1 - sw.r / sw.maxR);
      });

      if (this.flashRadius > 70) {
        this.animState = 'separating';
        this.animProgress = 0;
      }
    } else if (this.animState === 'separating') {
      this.animProgress += 0.018 * deltaTime;
      this.shockwaves.forEach(sw => {
        sw.r += sw.speed * deltaTime;
        sw.alpha = Math.max(0, 1 - sw.r / sw.maxR);
      });
      if (this.animProgress >= 1) {
        this.animState = 'idle';
        this.animProgress = 0;
      }
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // Fondo elegante estilo laboratorio con degradado radial
    this.drawBackground(ctx, w, h);

    const midX = w / 2;
    const midY = h / 2 - 10;

    // Calcular distribución horizontal de reactivos y productos
    const rCount = this.visualReactants.length;
    const pCount = this.visualProducts.length;

    // Espacio asignado a reactivos: [40, midX - 60]
    const leftWidth = midX - 100;
    const reactantPositions = this.calculateSlotPositions(40, midX - 60, rCount, midY);

    // Espacio asignado a productos: [midX + 60, w - 40]
    const productPositions = this.calculateSlotPositions(midX + 60, w - 40, pCount, midY);

    // Renderizar signos de '+' entre reactivos
    if (this.animState === 'idle' || this.animState === 'colliding') {
      for (let i = 0; i < rCount - 1; i++) {
        const p1 = reactantPositions[i];
        const p2 = reactantPositions[i + 1];
        const plusX = (p1.x + p2.x) / 2;
        const plusAlpha = this.animState === 'colliding' ? Math.max(0, 1 - this.animProgress * 1.5) : 1;
        this.drawPlusSign(ctx, plusX, midY, plusAlpha);
      }
    }

    // Renderizar flecha de reacción '→'
    const arrowAlpha = this.animState === 'idle' ? 1 : (this.animState === 'colliding' ? Math.max(0.2, 1 - this.animProgress) : 0.8);
    this.drawReactionArrow(ctx, midX, midY, arrowAlpha);

    // Renderizar signos de '+' entre productos
    if (this.animState === 'idle' || this.animState === 'separating') {
      for (let i = 0; i < pCount - 1; i++) {
        const p1 = productPositions[i];
        const p2 = productPositions[i + 1];
        const plusX = (p1.x + p2.x) / 2;
        const plusAlpha = this.animState === 'separating' ? Math.min(1, this.animProgress * 1.5) : 1;
        this.drawPlusSign(ctx, plusX, midY, plusAlpha);
      }
    }

    // Renderizar Átomos de Reactivos
    if (this.animState === 'idle') {
      this.visualReactants.forEach((atom, i) => {
        const pos = reactantPositions[i];
        // Sutil flotación senoidal
        const floatY = Math.sin(Date.now() * 0.002 + i) * 3;
        atom.draw(ctx, pos.x, pos.y + floatY, { showElectrons: this.showElectrons });
      });
    } else if (this.animState === 'colliding') {
      // Movimiento interpolado hacia el centro de colisión
      const ease = easeInOutCubic(this.animProgress);
      this.visualReactants.forEach((atom, i) => {
        const orig = reactantPositions[i];
        const curX = orig.x + (midX - orig.x) * ease;
        const curY = orig.y + (midY - orig.y) * ease;
        const opacity = 1 - ease * 0.3;
        atom.draw(ctx, curX, curY, { showElectrons: this.showElectrons, opacity });
      });
    }

    // Renderizar Destello y Ondas de Choque en el centro
    if (this.animState === 'flash' || this.animState === 'separating') {
      this.drawCollisionFlash(ctx, midX, midY);
    }

    // Renderizar Átomos de Productos
    if (this.animState === 'idle') {
      this.visualProducts.forEach((atom, i) => {
        const pos = productPositions[i];
        const floatY = Math.sin(Date.now() * 0.002 + i + 2) * 3;
        atom.draw(ctx, pos.x, pos.y + floatY, { showElectrons: this.showElectrons });
      });
    } else if (this.animState === 'separating') {
      // Emergen desde el centro hacia sus posiciones finales
      const ease = easeOutBack(this.animProgress);
      this.visualProducts.forEach((atom, i) => {
        const target = productPositions[i];
        const curX = midX + (target.x - midX) * ease;
        const curY = midY + (target.y - midY) * ease;
        const opacity = Math.min(1, this.animProgress * 1.8);
        atom.draw(ctx, curX, curY, { showElectrons: this.showElectrons, opacity });
      });
    }

    // Leyenda de partes de la reacción (Reactivos / Proyectil vs Productos / Núcleo)
    this.drawHeaders(ctx, midX, midY, w);
  }

  calculateSlotPositions(startX, endX, count, centerY) {
    if (count <= 0) return [];
    if (count === 1) {
      return [{ x: (startX + endX) / 2, y: centerY }];
    }
    const step = (endX - startX) / (count - 1);
    const positions = [];
    for (let i = 0; i < count; i++) {
      positions.push({ x: startX + i * step, y: centerY });
    }
    return positions;
  }

  drawBackground(ctx, w, h) {
    // Fondo radial profundo
    const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * 0.7);
    bgGrad.addColorStop(0, '#0c1222');
    bgGrad.addColorStop(0.5, '#080d1a');
    bgGrad.addColorStop(1, '#04070f');

    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Cuadrícula sutil de laboratorio
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  drawPlusSign(ctx, x, y, alpha = 1) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;

    // Resplandor
    const glow = ctx.createRadialGradient(x, y, 2, x, y, 18);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
    glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fill();

    // Cruz '+'
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';

    const s = 10;
    ctx.beginPath();
    ctx.moveTo(x - s, y);
    ctx.lineTo(x + s, y);
    ctx.moveTo(x, y - s);
    ctx.lineTo(x, y + s);
    ctx.stroke();

    ctx.restore();
  }

  drawReactionArrow(ctx, x, y, alpha = 1) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;

    // Pulsación suave
    const pulse = Math.sin(Date.now() * 0.004) * 0.15 + 0.85;

    // Fondo del nodo flecha
    const arrowBoxW = 44;
    const arrowBoxH = 34;

    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.strokeStyle = `rgba(56, 189, 248, ${0.4 * pulse})`;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.roundRect(x - arrowBoxW / 2, y - arrowBoxH / 2, arrowBoxW, arrowBoxH, 8);
    ctx.fill();
    ctx.stroke();

    // Flecha '→'
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('→', x + 1, y);

    ctx.restore();
  }

  drawCollisionFlash(ctx, x, y) {
    ctx.save();

    // Ondas de choque
    this.shockwaves.forEach(sw => {
      if (sw.alpha > 0.01) {
        ctx.strokeStyle = `rgba(255, 214, 10, ${sw.alpha})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(x, y, sw.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // Destello de energía central
    if (this.flashRadius > 0) {
      const grad = ctx.createRadialGradient(x, y, 2, x, y, this.flashRadius);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.3, '#ffd60a');
      grad.addColorStop(0.7, '#ff3b30');
      grad.addColorStop(1, 'rgba(255, 59, 48, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, this.flashRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  drawHeaders(ctx, midX, midY, w) {
    ctx.save();
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textBaseline = 'top';

    // Reactivos (lado izquierdo)
    ctx.fillStyle = '#64748b';
    ctx.textAlign = 'center';
    ctx.fillText('REACTIVOS (X + x: Blanco y Bala)', midX / 2, 14);

    // Productos (lado derecho)
    ctx.fillText('PRODUCTOS (Y + y: Nuevo Núcleo y Partícula)', midX + (w - midX) / 2, 14);

    ctx.restore();
  }
}

// Funciones de interpolación (easing) para animaciones suaves
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}
