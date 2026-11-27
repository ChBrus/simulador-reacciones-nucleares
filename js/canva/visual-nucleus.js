/**
 * Visual Nucleus & Atomic Model - Tema Claro FIME
 * Renderizado de nucleones (protones, neutrones) y orbitales electrónicos.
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

    this.protonsCount = Math.max(0, this.z);
    this.neutronsCount = Math.max(0, this.a - this.z);
    this.electronsCount = Math.max(0, this.z);

    this.nucleons = this.generateNucleons(this.protonsCount, this.neutronsCount);
    this.electronShells = this.calculateElectronShells(this.electronsCount);

    this.electronAngles = this.electronShells.map(shell =>
      Array.from({ length: shell.count }, (_, i) => (i * 2 * Math.PI) / shell.count)
    );
  }

  generateNucleons(numProtons, numNeutrons) {
    if (this.isUnknown) return [];

    const total = numProtons + numNeutrons;
    if (total === 0) return [];

    const maxVisual = Math.min(total, 60);
    const scaleFactor = total > maxVisual ? maxVisual / total : 1;

    const visProtons = Math.round(numProtons * scaleFactor);
    const visNeutrons = maxVisual - visProtons;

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

    const baseRadius = 6.5;
    const nuclearRadius = baseRadius * (Math.cbrt(total) * 1.5 + 0.5);

    const nucleons = [];
    const phi = (1 + Math.sqrt(5)) / 2;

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

      const y = 1 - (i / (types.length - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = 2 * Math.PI * i / phi;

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

  calculateElectronShells(electrons) {
    if (this.isParticle && this.entity.id !== 'beta_minus') {
      return [];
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
        radius: 36 + i * 16,
        speed: (0.035 / (i + 1)) * (i % 2 === 0 ? 1 : -1)
      });
      remaining -= count;
    }

    return shells;
  }

  updateAnimation(deltaTime = 1) {
    this.rotationAngle += 0.008 * deltaTime;

    this.electronShells.forEach((shell, sIdx) => {
      if (this.electronAngles[sIdx]) {
        for (let i = 0; i < this.electronAngles[sIdx].length; i++) {
          this.electronAngles[sIdx][i] += shell.speed * deltaTime;
        }
      }
    });
  }

  draw(ctx, cx, cy, options = {}) {
    const showElectrons = options.showElectrons !== false;
    const opacity = options.opacity !== undefined ? options.opacity : 1.0;

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(cx, cy);

    if (this.isUnknown) {
      this.drawUnknown(ctx);
      ctx.restore();
      return;
    }

    if (this.entity.symbol === 'γ' || (this.z === 0 && this.a === 0)) {
      this.drawGammaPhoton(ctx);
      ctx.restore();
      return;
    }

    if (this.entity.id === 'beta_minus' || this.entity.id === 'beta_plus' || (this.a === 0 && Math.abs(this.z) === 1)) {
      this.drawBetaParticle(ctx, this.z > 0);
      ctx.restore();
      return;
    }

    // 1. Órbitas y electrones
    if (showElectrons && this.electronShells.length > 0 && !this.isParticle) {
      this.drawElectrons(ctx);
    }

    // 2. Halo cuántico suave
    const totalNucleons = this.protonsCount + this.neutronsCount;
    const haloRadius = Math.max(16, 7 * Math.cbrt(Math.max(1, totalNucleons)) * 1.6);

    const haloGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, haloRadius * 1.3);
    haloGrad.addColorStop(0, 'rgba(0, 145, 63, 0.12)');
    haloGrad.addColorStop(0.6, 'rgba(0, 145, 63, 0.03)');
    haloGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(0, 0, haloRadius * 1.3, 0, Math.PI * 2);
    ctx.fill();

    // 3. Nucleones 3D
    const cosRot = Math.cos(this.rotationAngle);
    const sinRot = Math.sin(this.rotationAngle);

    const projected = this.nucleons.map(n => {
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

    projected.sort((a, b) => a.z - b.z);

    projected.forEach(n => {
      this.drawNucleon(ctx, n.x, n.y, n.z, n.r, n.type);
    });

    // 4. Etiqueta legible de texto
    this.drawLabel(ctx, haloRadius);

    ctx.restore();
  }

  drawNucleon(ctx, x, y, z, baseR, type) {
    const depthScale = 0.85 + (z + 20) / 100 * 0.3;
    const r = Math.max(3, baseR * depthScale);

    ctx.save();
    const grad = ctx.createRadialGradient(
      x - r * 0.35, y - r * 0.35, r * 0.1,
      x, y, r
    );

    if (type === 'proton') {
      // Protón: Rojo brillante
      grad.addColorStop(0, '#ffa39e');
      grad.addColorStop(0.3, '#ff4d4f');
      grad.addColorStop(0.85, '#dc2626');
      grad.addColorStop(1, '#991b1b');
    } else {
      // Neutrón: Azul cielo / pizarra
      grad.addColorStop(0, '#bae6fd');
      grad.addColorStop(0.3, '#38bdf8');
      grad.addColorStop(0.85, '#0284c7');
      grad.addColorStop(1, '#075985');
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Símbolo sutil blanco
    if (r >= 5.5) {
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${Math.round(r * 1.1)}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(type === 'proton' ? '+' : '0', x, y);
    }

    ctx.restore();
  }

  drawElectrons(ctx) {
    this.electronShells.forEach((shell, sIdx) => {
      // Órbita suave
      ctx.beginPath();
      ctx.ellipse(0, 0, shell.radius, shell.radius * 0.45, (sIdx * 35 * Math.PI) / 180, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 104, 55, 0.15)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const angles = this.electronAngles[sIdx] || [];
      const tilt = (sIdx * 35 * Math.PI) / 180;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      angles.forEach(ang => {
        const uX = Math.cos(ang) * shell.radius;
        const uY = Math.sin(ang) * (shell.radius * 0.45);
        const ex = uX * cosT - uY * sinT;
        const ey = uX * sinT + uY * cosT;

        // Brillo del electrón en ámbar
        const eGrad = ctx.createRadialGradient(ex, ey, 0.5, ex, ey, 5);
        eGrad.addColorStop(0, '#fef08a');
        eGrad.addColorStop(0.4, '#eab308');
        eGrad.addColorStop(1, 'rgba(234, 179, 8, 0)');

        ctx.fillStyle = eGrad;
        ctx.beginPath();
        ctx.arc(ex, ey, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.arc(ex, ey, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  }

  drawUnknown(ctx) {
    const pulse = 1 + Math.sin(Date.now() * 0.005) * 0.08;
    const r = 28 * pulse;

    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, r);
    grad.addColorStop(0, '#ede9fe');
    grad.addColorStop(0.6, '#ddd6fe');
    grad.addColorStop(1, 'rgba(221, 214, 254, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#7c3aed';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 24 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#6d28d9';
    ctx.font = 'bold 26px "Fira Code", monospace, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('?', 0, 0);

    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillStyle = '#7c3aed';
    ctx.fillText('Incógnita', 0, 38);
  }

  drawGammaPhoton(ctx) {
    const t = Date.now() * 0.01;
    ctx.save();

    ctx.beginPath();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;

    const len = 40;
    for (let x = -len; x <= len; x += 2) {
      const y = Math.sin((x * 0.2) - t) * 10 * (1 - Math.abs(x) / len);
      if (x === -len) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('γ', 0, -18);

    ctx.font = '600 11px system-ui, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText('Fotón Gamma', 0, 24);

    ctx.restore();
  }

  drawBetaParticle(ctx, isPositron = false) {
    const t = Date.now() * 0.006;
    const r = 8 + Math.sin(t) * 1.5;

    ctx.save();
    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 2);
    if (isPositron) {
      grad.addColorStop(0, '#fef2f2');
      grad.addColorStop(0.4, '#ef4444');
      grad.addColorStop(1, 'rgba(239, 68, 68, 0)');
    } else {
      grad.addColorStop(0, '#f0f9ff');
      grad.addColorStop(0.4, '#0284c7');
      grad.addColorStop(1, 'rgba(2, 132, 199, 0)');
    }

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isPositron ? '#dc2626' : '#0369a1';
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = isPositron ? '#991b1b' : '#075985';
    ctx.font = 'bold 16px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isPositron ? 'β⁺' : 'β⁻', 0, -14);

    ctx.font = '600 11px system-ui, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText(isPositron ? 'Positrón' : 'Electrón (β⁻)', 0, 22);

    ctx.restore();
  }

  drawLabel(ctx, haloRadius) {
    const yOffset = Math.max(haloRadius + 14, 46);
    const countPrefix = this.count > 1 ? `${this.count} × ` : '';

    // Símbolo en negrita oscura
    ctx.font = 'bold 16px system-ui, -apple-system, sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.textAlign = 'center';

    let displaySymbol = `${countPrefix}${this.symbol}`;
    if (!this.isParticle) {
      displaySymbol = `${countPrefix}²${this.a > 9 ? this.a : '⁰' + this.a}${this.symbol}`;
    }
    ctx.fillText(displaySymbol, 0, yOffset);

    // Nombre y conteo de protones, neutrones y electrones
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.fillStyle = '#006837';

    if (this.isParticle) {
      ctx.fillText(this.name, 0, yOffset + 15);
    } else {
      ctx.fillText(`${this.name}`, 0, yOffset + 15);
      ctx.font = '500 11px system-ui, sans-serif';
      ctx.fillStyle = '#64748b';
      ctx.fillText(`p⁺: ${this.protonsCount}  |  n⁰: ${this.neutronsCount}  |  e⁻: ${this.electronsCount}`, 0, yOffset + 28);
    }
  }
}
