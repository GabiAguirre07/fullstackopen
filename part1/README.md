# Parte 1: Introducción a React

Ejercicios 1.1 a 1.14 del curso [Full Stack Open](https://fullstackopen.com/es/part1).

| Proyecto | Ejercicios | Qué practica |
|---|---|---|
| [courseinfo](./courseinfo) | 1.1–1.5 | Componentes, props, desestructuración, objetos y arrays como datos |
| [unicafe](./unicafe) | 1.6–1.11 | `useState`, handlers, valores derivados, renderizado condicional, tablas |
| [anecdotes](./anecdotes) | 1.12–1.14 | Estado con arrays, inmutabilidad, valores derivados del estado |

## Cómo ejecutar cualquier proyecto

```bash
cd part1/<proyecto>
npm install
npm run dev     # abre la app en http://localhost:5173
npm run lint    # revisa el código con ESLint
```

Todos los proyectos se crearon con Vite (plantilla React + JavaScript).

## Conceptos de la parte

- **Componentes funcionales y JSX:** cada componente es una función que recibe `props` y devuelve lo que se dibuja.
- **Props y desestructuración:** `props` es un objeto con cada atributo JSX; se desestructura en el parámetro (`({ nombre }) => ...`).
- **Estado con `useState`:** cada render es una llamada nueva al componente, y el estado es una "foto" de ese render. El setter agenda un nuevo render; `setX(prev => ...)` actualiza a partir del valor anterior.
- **Handlers:** se pasa la función (`onClick={handleX}`), no su resultado. Las fábricas de handlers (`createXHandler(dato)`) devuelven la función que React ejecuta en el evento.
- **Inmutabilidad:** nunca se modifica el estado directamente; se copia (spread), se modifica la copia y se pasa al setter.
- **Valores derivados:** lo que se puede calcular a partir del estado se calcula en cada render en vez de guardarse.
- **Renderizado condicional:** return temprano, ternario y `&&`.
