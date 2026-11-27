# Reacciones Nucleares | Simulador

Simulador interactivo y didáctico de reacciones nucleares desarrollado para la materia de **Física Moderna** en la **Facultad de Ingeniería Mecánica y Eléctrica (FIME - UANL)**.

**Docente:** Dr. Aldo Raudel Martínez Moreno  
**Grupo:** 027 | **Salón:** 9205 | **Hora:** N1-N3  

### Integrantes del Equipo:
| Nombre | Matrícula |
|---|---|
| Jesús Jared Quiñones Fuentes | 2106450 |
| Violeta Anahí González Pérez | 2143482 |
| Christopher Bruno Carrillo Pulido | 2271575 |

---

## 🚀 Despliegue en GitHub Pages

Este proyecto está construido con un **stack vanilla modular (HTML5, CSS3, JavaScript ES6)** sin necesidad de dependencias, compiladores o frameworks pesados. Funciona directamente en cualquier navegador moderno y está 100% optimizado para **GitHub Pages**.

### Para activarlo en tu repositorio de GitHub:
1. Sube los cambios al repositorio (`git push origin main`).
2. En GitHub, ve a **Settings** > **Pages**.
3. En **Source**, selecciona `Deploy from a branch`.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Haz clic en **Save**. En un par de minutos estará disponible en `https://<tu-usuario>.github.io/<tu-repositorio>/`.

---

## ⚛️ Características de la Simulación

1. **Ecuación Nuclear Totalmente Editable**:
   - Modificación libre de número másico ($A$) y número atómico / protones ($Z$).
   - Selector visual de partículas rápidas ($\alpha$, $p$, $n$, $d$, $t$, $\beta^-$, $\beta^+$, $\gamma$).
   - **Tabla Periódica Interactiva** completa (elementos 1 al 118) con buscador en tiempo real y codificación por familias químicas.
   - Botón para **Invertir el Orden de la Reacción** (intercambia reactivos $\leftrightarrow$ productos).
   - Botón para **Resolver Incógnitas (?)** automáticamente según las leyes de conservación.

2. **Simulación Cuántica en Canvas HTML5**:
   - Visualización de cada núcleo atómico compuesto por nucleones tridimensionales esféricos (**protones $p^+$** en rojo brillante y **neutrones $n^0$** en celeste).
   - Capas orbitales electrónicas de Bohr con **electrones ($e^-$)** orbitando a velocidades proporcionales (con opción de activar/desactivar).
   - Representación clara de la suma con signos **$+$** entre reactivos/productos y flecha **$\to$** en el centro.
   - Animación cinemática fluida de colisión, destello nuclear de interacción y separación de productos.

3. **Verificaciones Físicas en Tiempo Real**:
   - **Conservación de la carga eléctrica**: $\Sigma Z_{inicial} = \Sigma Z_{final}$.
   - **Conservación del número de nucleones**: $\Sigma A_{inicial} = \Sigma A_{final}$.
   - **Cálculo del Valor $Q$ de la Reacción**:
     $$Q = (m_{reactivos} - m_{productos}) \times 931.5 \text{ MeV}$$
     Clasificación automática en **Exoérgica** (libera energía cinética/fotones) o **Endoérgica** (absorbe energía, requiriendo energía cinética umbral).
   - **Forma Abreviada $X(x, y)Y$**: Identificación de blanco ($X$), proyectil/bala ($x$), partícula emitida ($y$) y nuevo núcleo residual ($Y$).
   - **Clasificación del tipo de reacción**: Detección de transmutaciones artificiales o generación de isótopos.

4. **Problemas de Clase Precargados (Presentación FIME)**:
   - **Problema 1 (Rutherford 1919)**: $^{14}_7\text{N} + ^4_2\text{He} \to ^1_1\text{H} + \text{?}$ $\implies ^{17}_8\text{O}$
   - **Problema 2 (Identificar la bala)**: $^{10}_5\text{B} + \text{?} \to ^{13}_6\text{C} + ^1_1\text{H}$ $\implies ^4_2\text{He}$ ($\alpha$)
   - **Problema 3 (Forma abreviada)**: $^{27}_{13}\text{Al} + ^1_0\text{n} \to ^{24}_{11}\text{Na} + ^4_2\text{He} \implies ^{27}_{13}\text{Al}(n, \alpha)^{24}_{11}\text{Na}$
   - **Problema 4 (Completar con forma abreviada)**: $^{27}_{13}\text{Al}(\alpha, n)Y \implies ^{30}_{15}\text{P}$
   - **Problema 5 (¿Cambia el elemento o es isótopo?)**: $^{16}_8\text{O}(d, p)^{17}_8\text{O}$
   - **Fisión Nuclear del Uranio-235** y **Fusión Deuterio-Tritio**.

---

## 📁 Estructura del Proyecto

```
simulador-reacciones-nucleares/
├── index.html                 # Página principal del simulador (GitHub Pages root)
├── README.md                  # Documentación general y guía de uso
├── css/
│   ├── style.css              # Variables globales, reset, tema Dark Lab
│   └── components/
│       ├── header.css         # Cabecera, logos y selector de presets
│       ├── reaction.css       # Editor de ecuación, inputs A/Z, botones invertir
│       ├── canvas.css         # Controles del canvas y leyenda de partículas
│       ├── analysis.css       # Tarjetas de leyes de conservación y valor Q
│       └── periodic-table.css # Modal de la tabla periódica interactiva
├── js/
│   ├── main.js                # Orquestador principal y eventos DOM
│   ├── elements-data.js       # Tabla periódica (1-118), masas isotópicas y partículas
│   ├── simulation/
│   │   ├── reaction-engine.js # Motor de balances Z y A, inversión, notación X(x,y)Y
│   │   ├── q-value.js         # Cálculo de energía Q (MeV, Joules, exo/endoérgica)
│   │   └── examples.js        # Problemas de clase del PDF de FIME
│   └── canva/
│       ├── visual-nucleus.js  # Renderizado 3D de nucleones, esferas y orbitales
│       └── reaction-canvas.js # Loop de animación, colisiones y efectos visuales
└── docs/
    ├── README.md              # Especificación inicial del proyecto
    └── src/
        └── Equipo 3.pdf       # Presentación base de la materia
```

---

## 💻 Ejecución Local

Para probarlo localmente en tu computadora puedes abrirlo directamente o mediante un servidor estático:

```bash
# Con Python 3
python3 -m http.server 8000

# Con Node.js (npx)
npx serve .
```

Abre tu navegador en `http://localhost:8000`.
