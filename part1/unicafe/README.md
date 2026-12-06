# unicafe

Ejercicios **1.6–1.11**. Una app para dejar opiniones (good, neutral, bad) y ver estadísticas de las respuestas.

## Ejecutar

```bash
npm install
npm run dev
```

## Estructura

Todo está en `src/App.jsx`:

```
App               → estado: un contador por tipo de opinión
├── Button (x3)   → un botón por opinión
└── Statistics    → calcula y muestra las estadísticas
    └── StatisticLine (x6) → una fila de la tabla
```

## Estado

| Estado | Tipo | Qué guarda |
|---|---|---|
| `good` | number | cantidad de opiniones buenas |
| `neutral` | number | cantidad de opiniones neutras |
| `bad` | number | cantidad de opiniones malas |

Solo se guarda lo que no se puede calcular. Total, promedio y porcentaje positivo son **valores derivados**: `Statistics` los calcula en cada render a partir de las props.

## Flujo de un clic

1. En el render, `createIncrementHandler(setGood)` crea la función del botón. El setter queda guardado por **closure**.
2. Al hacer clic, React ejecuta esa función, que llama a `setGood(prev => prev + 1)`.
3. React vuelve a renderizar `App` con el nuevo valor, y `Statistics` recalcula todo.

## Conceptos aplicados

- **Fábrica de handlers** (`createIncrementHandler`): un mismo patrón para los tres botones, sin repetir código.
- **Actualizar desde el valor anterior:** `setCounter(prev => prev + 1)`.
- **Return temprano:** si todavía no hay votos, `Statistics` muestra "No feedback given".
- **Tabla HTML semántica:** `<table>` → `<tbody>` → `<tr>` → `<td>`.
- **Componentes reutilizables:** `Button` y `StatisticLine` reciben el texto y el valor por props.
