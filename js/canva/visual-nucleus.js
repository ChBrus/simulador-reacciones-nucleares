/**
 * Visual Nucleus & Atomic Model
 * Genera la geometría y el renderizado 2D/3D de los nucleones (protones, neutrones)
 * y orbitales electrónicos de cada elemento o partícula.
 */

export class VisualAtom {
  constructor(entity) {
    this.updateEntity(entity);
    this.rotationAngle = Math.random() * Math.PI * 2;
    this.electronAngles = [];
  }

  updateEntity(entity) {
    this.entity = entity;
    this.z = entity.z || 0;
    this.a = entity.a || 0;
    this.symbol = entity.symbol || '?';
    this.name = entity.name || '';
    this.isUnknown = entity.isUnknown || false;
    this.isParticle = entity.isParticle || false;
    this.particleId = entity.particleId || null;
    this.count = entity.count || 1;

    // Calcular número de protones y neutrones
    this.protonsCount = Math.max(0, this.z);
    this.neutronsCount = Math.max(0, this.a - this.z);
    this.electronsCount = Math.max(0, this.z);

    // Generar posiciones fijas relativas de nucleones
    this.nucleons = this.generateNucleons(this.protonsCount, this.neutronsCount);

    // Configurar capas electrónicas (Modelo de Bohr: 2, 8, 18, 32...)
    this.electronShells = this.calculateElectronShells(this.electronsCount);

    // Ángulos iniciales para los electrones
    this.electronAngles = this.electronShells.map(shell =>
      Array.from({ length: shell.count }, (_, i) => (i * 2 * Math.PI) / shell.count)
    );
  }

  /**
   * Genera posiciones 3D proyectadas a 2D para protones y neutrones
   * utilizando una espiral de Fibonacci esférica / empaquetamiento nuclear
   */
  generateNucleons(numProtons, numNeutrons) {
    if (this.isUnknown) return [];

    const total = numProtons + numNeutrons;
    if (total === 0) return [];

    // Límite representativo para núcleos masivos para evitar saturar el canvas (ej. Uranio 235)
    const maxVisual = Math.min(total, 60);
    const scaleFactor = total > maxVisual ? maxVisual / total : 1;

    const visProtons = Math.round(numProtons * scaleFactor);
    const visNeutrons = maxVisual - visProtons;

    // Crear lista mezclada alternada de nucleones
    const types = [];
    let pLeft = visProtons, nLeft = visNeutrons;
    while (pLeft > 0 || nLeft > 0) {
      if (pLeft > 0 && (nLeft === 0 || Math.random() < pLeft / (pLeft + nLeft))) {
        types.push('proton');
        pLeft--;
      } else if (nLeft > 0) {
        types.push('neutron');
        nLeft--;
      }
    }

    // Radio del núcleo aproximado: R proporcional a A^(1/3)
    const baseRadius = 6.5; // tamaño de cada nucleón
    const nuclearRadius = baseRadius * (Math.cbrt(total) * 1.5 + 0.5);

    const nucleons = [];
    const phi = (1 + Math.sqrt(5)) / 2; // Golden ratio

    for (let i = 0; i < types.length; i++) {
      if (types.length === 1) {
        nucleons.push({
          type: types[i],
          x: 0,
          y: 0,
          z: 0,
          r: baseRadius
        });
        continue;
      }

      // Distribución esférica de Fibonacci
      const y = 1 - (i / (types.length - 1)) * 2; // de 1 a -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = 2 * Math.PI * i / phi;

      // Distribuir en diferentes capas radiales internas y superficiales
      const layerDist = Math.pow((i + 1) / types.length, 0.5) * nuclearRadius;
      const x = Math.cos(theta) * radiusAtY * layerDist;
      const z = Math.sin(theta) * radiusAtY * layerDist;
      const cy = y * layerDist;

      nucleons.push({
        type: types[i],
        x: x,
        y: cy,
        z: z,
        r: baseRadius
      });
    }

    return nucleons;
  }

  /**
   * Distribución electrónica por niveles de energía (Bohr: 2, 8, 18, 32...)
   */
  calculateElectronShells(electrons) {
    if (this.isParticle && this.entity.id !== 'beta_minus') {
      return []; // Las partículas nucleares puras no muestran orbitales
    }

    const capacities = [2, 8, 18, 32, 32, 18, 8];
    const shells = [];
    let remaining = electrons;

    for (let i = 0; i < capacities.length; i++) {
      if (remaining <= 0) break;
      const count = Math.min(remaining, capacities[i]);
      shells.push({
        shellIndex: i + 1,
        count: count,
        radius: 36 + i * 16, // radio de la órbita
        speed: (0.035 / (i + 1)) * (i % 2 === 0 ? 1 : -1) // velocidad y sentido alternado
      });
      remaining -= count;
    }

    return shells;
  }

  /**
   * Actualiza la rotación de nucleones y electrones por cuadro
   */
  updateAnimation(deltaTime = 1) {
    this.rotationAngle += 0.008 * deltaTime;

    // Rotar electrones
    this.electronShells.forEach((shell, sIdx) => {
      if (this.electronAngles[sIdx]) {
        for (let i = 0; i < this.electronAngles[sIdx].length; i++) {
          this.electronAngles[sIdx][i] += shell.speed * deltaTime;
        }
      }
    });
  }

  /**
   * Renderiza el átomo / partícula en el canvas en la posición (cx, cy)
   */
  draw(ctx, cx, cy, options = {}) {
    const showElectrons = options.showElectrons !== false;
    const highlight = options.highlight || false;
    const opacity = options.opacity !== undefined ? options.opacity : 1.0;

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(cx, cy);

    // Si es una incógnita cuántica "?"
    if (this.isUnknown) {
      this.drawUnknown(ctx);
      ctx.restore();
      return;
    }

    // Si es radiación gamma (fotón)
    if (this.entity.symbol === 'γ' || (this.z === 0 && this.a === 0)) {
      this.drawGammaPhoton(ctx);
      ctx.restore();
      return;
    }

    // Si es partícula beta (electrón o positrón solitario)
    if (this.entity.id === 'beta_minus' || this.entity.id === 'beta_plus' || (this.a === 0 && Math.abs(this.z) === 1)) {
      this.drawBetaParticle(ctx, this.z > 0);
      ctx.restore();
      return;
    }

    // 1. Dibujar órbitas y electrones si está activado
    if (showElectrons && this.electronShells.length > 0 && !this.isParticle) {
      this.drawElectrons(ctx);
    }

    // 2. Halo cuántico del núcleo
    const totalNucleons = this.protonsCount + this.neutronsCount;
    const haloRadius = Math.max(16, 7 * Math.cbrt(Math.max(1, totalNucleons)) * 1.6);

    const haloGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, haloRadius * 1.3);
    haloGrad.addColorStop(0, 'rgba(100, 180, 255, 0.25)');
    haloGrad.addColorStop(0.6, 'rgba(64, 120, 255, 0.08)');
    haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(0, 0, haloRadius * 1.3, 0, Math.PI * 2);
    ctx.fill();

    // 3. Dibujar nucleones ordenados por eje Z (profundidad 3D simulada)
    const cosRot = Math.cos(this.rotationAngle);
    const sinRot = Math.sin(this.rotationAngle);

    const projected = this.nucleons.map(n => {
      // Rotación 3D alrededor del eje Y
      const rotX = n.x * cosRot - n.z * sinRot;
      const rotZ = n.x * sinRot + n.z * cosRot;
      return {
        type: n.type,
        x: rotX,
        y: n.y,
        z: rotZ,
        r: n.r
      };
    });

    // Ordenar de atrás hacia adelante para efecto de oclusión 3D
    projected.sort((a, b) => a.z - b.z);

    projected.forEach(n => {
      this.drawNucleon(ctx, n.x, n.y, n.z, n.r, n.type);
    });

    // 4. Etiqueta informativa debajo del núcleo
    this.drawLabel(ctx, haloRadius);

    ctx.restore();
  }

  /**
   * Dibuja un solo nucleón (protón o neutrón) con sombreado 3D
   */
  drawNucleon(ctx, x, y, z, baseR, type) {
    // Escala de profundidad
    const depthScale = 0.85 + (z + 20) / 100 * 0.3;
    const r = Math.max(3, baseR * depthScale);

    ctx.save();
    const grad = ctx.createRadialGradient(
      x - r * 0.35, y - r * 0.35, r * 0.1,
      x, y, r
    );

    if (type === 'proton') {
      // Protón: Rojo / Carmesí brillante con reflejo
      grad.addColorStop(0, '#ff9999');
      grad.addColorStop(0.3, '#ff3b30');
      grad.addColorStop(0.85, '#b30006');
      grad.addColorStop(1, '#590003');
    } else {
      // Neutrón: Celeste / Azul pizarra neutro con reflejo
      grad.addColorStop(0, '#c7e9ff');
      grad.addColorStop(0.3, '#38a3ff');
      grad.addColorStop(0.85, '#0052a3');
      grad.addColorStop(1, '#00254d');
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Símbolo sutil en la superficie si hay suficiente tamaño
    if (r >= 5.5) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.font = `bold ${Math.round(r * 1.1)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(type === 'proton' ? '+' : '0', x, y);
    }

    ctx.restore();
  }

  /**
   * Dibuja las órbitas y los electrones orbitando
   */
  drawElectrons(ctx) {
    this.electronShells.forEach((shell, sIdx) => {
      // Órbita
      ctx.beginPath();
      ctx.ellipse(0, 0, shell.radius, shell.radius * 0.45, (sIdx * 35 * Math.PI) / 180, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(100, 200, 255, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Electrones en esta órbita
      const angles = this.electronAngles[sIdx] || [];
      const tilt = (sIdx * 35 * Math.PI) / 180;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      angles.forEach(ang => {
        const uX = Math.cos(ang) * shell.radius;
        const uY = Math.sin(ang) * (shell.radius * 0.45);
        // Rotar según la inclinación orbital
        const ex = uX * cosT - uY * sinT;
        const ey = uX * sinT + uY * cosT;

        // Brillo del electrón
        const eGrad = ctx.createRadialGradient(ex, ey, 0.5, ex, ey, 4);
        eGrad.addColorStop(0, '#ffffff');
        eGrad.addColorStop(0.4, '#ffd60a');
        eGrad.addColorStop(1, 'rgba(255, 214, 10, 0)');

        ctx.fillStyle = eGrad;
        ctx.beginPath();
        ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Núcleo del electrón
        ctx.fillStyle = '#fffae0';
        ctx.beginPath();
        ctx.arc(ex, ey, 2, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  }

  /**
   * Dibuja la incógnita cuántica con una esfera de probabilidad pulsante
   */
  drawUnknown(ctx) {
    const pulse = 1 + Math.sin(Date.now() * 0.005) * 0.08;
    const r = 28 * pulse;

    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, r);
    grad.addColorStop(0, 'rgba(191, 90, 242, 0.9)');
    grad.addColorStop(0.6, 'rgba(142, 68, 173, 0.5)');
    grad.addColorStop(1, 'rgba(142, 68, 173, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    // Borde brillante punteado
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#e0aaff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 24 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Signo de interrogación
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px "Fira Code", monospace, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, 0);

    // Etiqueta
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillStyle = '#e0aaff';
    ctx.fillText('Incógnita', 0, 38);
  }

  /**
   * Dibuja un fotón de radiación gamma (onda electromagnética animada)
   */
  drawGammaPhoton(ctx) {
    const t = Date.now() * 0.01;
    ctx.save();

    // Ondulación sinusoidal
    ctx.beginPath();
    ctx.strokeStyle = '#ffd60a';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#ffeaa7';
    ctx.shadowBlur = 12;

    const len = 40;
    for (let x = -len; x <= len; x += 2) {
      const y = Math.sin((x * 0.2) - t) * 10 * (1 - Math.abs(x) / len);
      if (x === -len) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#ffd60a';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('γ', 0, -18);

    ctx.font = '11px system-ui, sans-serif';
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText('Fotón Gamma', 0, 24);

    ctx.restore();
  }

  /**
   * Dibuja una partícula beta (electrón o positrón libre)
   */
  drawBetaParticle(ctx, isPositron = false) {
    const t = Date.now() * 0.006;
    const r = 8 + Math.sin(t) * 1.5;

    ctx.save();
    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 2);
    if (isPositron) {
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.3, '#ff2d55');
      grad.addColorStop(1, 'rgba(255, 45, 85, 0)');
    } else {
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.3, '#00d2ff');
      grad.addColorStop(1, 'rgba(0, 210, 255, 0)');
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isPositron ? '#ff2d55' : '#00d2ff';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isPositron ? 'β⁺' : 'β⁻', 0, -14);

    ctx.font = '11px system-ui, sans-serif';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(isPositron ? 'Positrón' : 'Electrón (β⁻)', 0, 22);

    ctx.restore();
  }

  /**
   * Dibuja etiquetas de texto debajo del elemento (símbolo nuclear, nombre, p y e)
   */
  drawLabel(ctx, haloRadius) {
    const yOffset = Math.max(haloRadius + 14, 46);

    // Multiplicador si count > 1 (ej. "3 n")
    const countPrefix = this.count > 1 ? `${this.count} × ` : '';

    // Símbolo nuclear enriquecido con superíndice (A) y subíndice (Z)
    ctx.font = 'bold 15px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';

    let displaySymbol = `${countPrefix}${this.symbol}`;
    if (!this.isParticle) {
      displaySymbol = `${countPrefix}²${this.a > 9 ? this.a : '⁰' + this.a}${this.symbol}`;
    }
    ctx.fillText(displaySymbol, 0, yOffset);

    // Nombre y conteo de protones y neutrones/electrones
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillStyle = '#94a3b8';

    if (this.isParticle) {
      ctx.fillText(this.name, 0, yOffset + 14);
    } else {
      ctx.fillText(`${this.name}`, 0, yOffset + 14);
      ctx.fillStyle = '#64748b';
      ctx.fillText(`p⁺: ${this.protonsCount}  |  n⁰: ${this.neutronsCount}  |  e⁻: ${this.electronsCount}`, 0, yOffset + 27);
    }
  }
}
