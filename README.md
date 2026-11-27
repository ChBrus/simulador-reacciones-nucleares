# Reacciones Nucleares | Simulador ⚛️

Simulador interactivo y didáctico de reacciones nucleares diseñado para la materia de **Física Moderna** en la **Facultad de Ingeniería Mecánica y Eléctrica (FIME - UANL)**.

![FIME UANL](https://img.shields.io/badge/FIME-UANL-006837?style=for-the-badge&logo=school)
![Stack](https://img.shields.io/badge/Stack-Vanilla_HTML5_|_CSS3_|_ES6_JS-00913f?style=for-the-badge)
![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub_Pages_Ready-success?style=for-the-badge&logo=github)

---

## 👨‍🏫 Información Académica

- **Universidad:** Universidad Autónoma de Nuevo León (UANL)
- **Facultad:** Facultad de Ingeniería Mecánica y Eléctrica (FIME)
- **Materia:** Física Moderna
- **Docente:** Dr. Aldo Raudel Martínez Moreno
- **Grupo:** 027 | **Salón:** 9205 | **Hora:** N1-N3

### 👥 Integrantes del Equipo 3

| Nombre | Matrícula | Carrera |
| :--- | :---: | :---: |
| **Jesús Jared Quiñones Fuentes** | 2106450 | FIME |
| **Violeta Anahí González Pérez** | 2143482 | FIME |
| **Christopher Bruno Carrillo Pulido** | 2271575 | FIME |

---

## 🎯 Objetivo del Proyecto

El objetivo es proveer una herramienta web interactiva, moderna y accesible para estudiantes y docentes que permita:
1. **Comprender y experimentar las leyes que gobiernan las reacciones nucleares**:
   - **Conservación de la carga eléctrica**: $\sum Z_{\text{inicial}} = \sum Z_{\text{final}}$
   - **Conservación del número de nucleones**: $\sum A_{\text{inicial}} = \sum A_{\text{final}}$
   - **Conservación de la masa-energía (Valor $Q$)**: $Q = (m_{\text{reactivos}} - m_{\text{productos}}) \times 931.5 \text{ MeV}$
2. **Visualizar el proceso nuclear a nivel atómico** en un Canvas 2D/3D con protones, neutrones, electrones orbitando, colisión cinemática y destello de reacción.
3. **Resolver incógnitas nucleares (?)** automáticamente y aprender a escribir la **forma abreviada $X(x, y)Y$** con problemas reales extraídos de la presentación de la materia.

---

## ✨ Características Principales

### 1. 🧪 Ecuación Nuclear Interactiva
- **Edición en tiempo real**: Modifica el número másico ($A$) y el número atómico ($Z$) directamente mediante inputs numéricos codificados por color (azul para masa, rojo para protones).
- **Selector de Elementos**: Haz clic en el símbolo de cualquier nucleido para abrir la **Tabla Periódica Interactiva**.
- **Acciones rápidas**:
  - `⇄ Invertir Reacción`: Intercambia los reactivos y productos con un solo clic.
  - `? Resolver Incógnita`: Identifica la partícula o nucleido faltante en la ecuación basándose en las leyes de conservación (ideal para resolver ejercicios de clase).
  - `+ Añadir Reactivo` / `+ Añadir Producto`: Expande la reacción a múltiples partículas (útil en fisión con neutrones secundarios).

### 2. ⚛️ Visualizador Cuántico en Canvas
- **Representación esférica 3D** de los nucleones utilizando un algoritmo de empaquetamiento nuclear esférico basado en la espiral de Fibonacci:
  - **Protones ($p^+$)**: Esferas carmesí con reflejo y signo `$+$`.
  - **Neutrones ($n^0$)**: Esferas celeste cielo con signo `$0$`.
  - **Electrones ($e^-$)**: Distribuidos en niveles energéticos de Bohr ($n=1, 2, 3\dots$) orbitando a velocidades angulares diferenciadas.
- **Cinemática de Reacción**: Animación fluida de aproximación de reactivos, destello de choque/fusión y eyección de productos.
- **Controles de Simulación**: Reproducir, pausar, reiniciar, selector de velocidad ($0.5\times$, $1\times$, $2\times$) y alternador de electrones.

### 3. 📊 Verificación Física en Tiempo Real
- **Balanceo automático**: Indicadores de estado visuales en verde o rojo alertando de cualquier violación a la conservación de $Z$ o $A$.
- **Cálculo del Valor $Q$**: 
  - Cálculo de la masa inicial y final en unidades $u$.
  - Conversión a $\text{MeV}$ ($1\text{ u} = 931.5\text{ MeV}$) y a Joules.
  - Clasificación en **Exoérgica** (libera energía, $Q > 0$) o **Endoérgica** (absorbe energía, $Q < 0$).
- **Notación Abreviada $X(x, y)Y$**: Genera automáticamente la lectura formal de la reacción (Blanco $X$, Proyectil $x$, Partícula emitida $y$, Núcleo residual $Y$) según la diapositiva 4 de la presentación.
- **Clasificación del resultado**: Detecta transmutaciones atómicas (cambio en $Z$) o producción de isótopos del elemento original.

### 4. 📚 Problemas de Clase Precargados (PDF de FIME)
Incluye un selector rápido con los problemas vistos en la presentación:
- **Problema 1 (Rutherford 1919)**: $^{14}_7\text{N} + ^4_2\text{He} \to ^1_1\text{H} + \text{?} \implies ^{17}_8\text{O}$
- **Problema 2 (Identificar la bala)**: $^{10}_5\text{B} + \text{?} \to ^{13}_6\text{C} + ^1_1\text{H} \implies ^4_2\text{He}$ ($\alpha$)
- **Problema 3 (Forma abreviada)**: $^{27}_{13}\text{Al} + ^1_0\text{n} \to ^{24}_{11}\text{Na} + ^4_2\text{He} \implies ^{27}_{13}\text{Al}(n, \alpha)^{24}_{11}\text{Na}$
- **Problema 4 (Completar con forma abreviada)**: $^{27}_{13}\text{Al}(\alpha, n)Y \implies ^{30}_{15}\text{P}$
- **Problema 5 (¿Cambia el elemento o es isótopo?)**: $^{16}_8\text{O}(d, p)^{17}_8\text{O}$
- **Reacciones Energéticas Clásicas**: Fusión Deuterio-Tritio ($D-T$) y Fisión Nuclear del Uranio-235.

---

## 🎨 Diseño Visual (Identidad FIME)

El diseño fue desarrollado con una estética institucional limpia, clara y amigable:
- **Fondo blanco y gris perla** con tarjetas de sombra suave para reducir la fatiga visual.
- **Verde FIME institucional** (`#006837` y `#00913f`) para botones de acción, acentos y bordes principales.
- **Tabla periódica en tonos pastel** para facilitar la distinción de familias químicas (metales alcalinos, halógenos, gases nobles, lantánidos, actínidos, etc.).

---

## 🚀 Despliegue en GitHub Pages

El proyecto es **100% estático** (HTML5 + CSS3 + ES6 JavaScript). No requiere `node_modules`, `npm run build`, ni configuraciones de backend.

### Pasos para publicar:
1. Haz push de la rama `main` a tu repositorio en GitHub:
   ```bash
   git push origin main
   ```
2. Entra a tu repositorio en GitHub y ve a **Settings** > **Pages**.
3. En la sección **Build and deployment** > **Source**, selecciona `Deploy from a branch`.
4. Elige la rama `main` y la carpeta `/ (root)`.
5. Haz clic en **Save**. En un par de minutos tu simulador estará en línea en:
   `https://<tu-usuario>.github.io/<tu-repositorio>/`

---

## 💻 Ejecución Local

Si deseas probar el simulador en tu máquina local:

```bash
# Opción 1: Con Python 3
python3 -m http.server 8000

# Opción 2: Con Node.js
npx serve .
```

Luego abre en tu navegador `http://localhost:8000`.

---

## 📂 Arquitectura de Archivos

```
simulador-reacciones-nucleares/
├── index.html                 # Punto de entrada de la aplicación
├── README.md                  # Documentación principal del repositorio
├── docs/                      # Material de referencia y requerimientos
│   ├── README.md              # Requerimientos originales
│   └── src/Equipo 3.pdf       # Presentación base de Física Moderna
├── css/
│   ├── style.css              # Variables FIME, tipografía y utilidades
│   └── components/
│       ├── header.css         # Barra superior institucional y modal de equipo
│       ├── reaction.css       # Editor de ecuaciones y nucleidos
│       ├── canvas.css         # Controles del canvas y leyenda de partículas
│       ├── analysis.css       # Tarjetas de conservación y cálculo de valor Q
│       └── periodic-table.css # Modal de la tabla periódica interactiva
└── js/
    ├── main.js                # Controlador principal de la UI y eventos
    ├── elements-data.js       # Base de datos de elementos 1-118 y masas isotópicas
    ├── simulation/
    │   ├── reaction-engine.js # Motor de física nuclear, balances e incógnitas
    │   ├── q-value.js         # Cálculo de energía Q y clasificación de reacciones
    │   └── examples.js        # Problemas de clase precargados
    └── canva/
        ├── visual-nucleus.js  # Renderizado de esferas nucleares y orbitales
        └── reaction-canvas.js # Motor de animación en Canvas HTML5
```
