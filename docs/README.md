# Simulador de Reacciones Nucleares

Este proyecto es un simulador de reacciones nucleares para la materia de Física Moderna en la Facultad de Ingeniería Mecánica y Elétrica (FIME). El equipo está conformado por:

| Nombre                            | Matrícula |
| --------------------------------- | --------- |
| Jesús Jared Quiñones Fuentes      | 2106450   |
| Violeta Anahí González            | 2143482   |
| Christopher Bruno Carrillo Pulido | 2271575   |
## Estructura
Este proyecto va a contar con un stack vanilla de `HTML`, `CSS`, `JavaScript`, en el cuál se va a requerir una estructura de carpetas similar a:

| Carpeta           | Funcionalidad                                                                                                                     |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `css/`            | Carpeta general para el CSS del proyecto. Variables de ayuda, paleta de colores, fuentes de texto, etcétera.                      |
| `css/components/` | Componentes que se vayan creando, estos deben de estar enfocados en sus animaciones individuales, sus variables propias, etcétera |
| `js`              | Carpeta general con JavaScript modular para el funcionamiento del proyecto                                                        |
| `js/simulation`   | Archivos modulares con código JavaScript para dividir las funcionalidades de la simulación en capas                               |
| `js/canva`        | Archivos modulares para el funcionamiento del Canva dónde ocurrirá la simulación                                                  |

## Objetivo del Proyecto
El proyecto va a estar enfocado en una sola página, dónde la parte principal del proyecto será un simulador basado en el contenido del archivo: [Presentación de Reacciones Nucleares.pdf](<docs/src/Equipo 3.pdf>), Aquí vendrán conceptos básicos del tema, pero en lo que se requiere enfocar es en los problemas.
Requerimos que el proyecto tenga una reacción a la cuál se le pueda añadir elementos de un lado y del otro (obviamente con sus respectivas verificaciones de que estas realmente puedan pasar) y se pueda invertir el orden de la reacción, añadir más elementos a la reacción y poder seleccionar el tipo del elemento a partir de su número másico y sus protones. También quiero que cuando quieras seleccionar un elemento químico puedas ver una tabla periódica para poder elegir.

Todo este proyecto se piensa que sea de una página, dónde primero se vea el título:
> Reacciones Nucleares | Simulador

Luego, se tiene que ver la reacción editable con los inputs respectivos. Y debajo, tiene que venir un canva donde se vea de forma más visual el elemento químico, con bolitas que representen los protones y electrones de cada elemento, se vea que se están sumando (con un signo de `+`) y en qué resultan. El resultado de estos no debe de verse tan complejo, nomás con un "->" y ya de forma visual el elemento.