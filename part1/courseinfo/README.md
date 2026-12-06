# courseinfo (parte 1)

Ejercicios **1.1–1.5**. Muestra el nombre de un curso, sus tres partes con la cantidad de ejercicios de cada una y el total.

## Ejecutar

```bash
npm install
npm run dev
```

## Estructura

Todo está en `src/App.jsx` (la separación en archivos llega en la parte 2):

```
App          → define el objeto `curso` y lo reparte por props
├── Header   → nombre del curso (<h1>)
├── Content  → las tres partes
│   └── Part → una parte y sus ejercicios
└── Total    → suma de ejercicios
```

## Flujo de datos

`App` es el dueño de los datos (`curso = { nombre, partes: [...] }`). Cada hijo recibe solo lo que necesita:

- `Header` recibe `curso.nombre`.
- `Content` y `Total` reciben `curso.partes`.

## Conceptos aplicados

- **Props y desestructuración en el parámetro:** `({ nombre }) => ...`.
- **Desestructuración de arrays por posición:** `const [primera, segunda, tercera] = partes` en `Content`.
- **Desestructuración con renombre:** `{ ejercicios: ejercicios1 }` en `Total`.
- **Evolución del ejercicio:** los datos pasaron de variables sueltas (1.1) a un objeto con un array de partes (1.5).

## Limitaciones (a propósito para esta etapa)

`Content` y `Total` asumen exactamente tres partes. En **part2/courseinfo** se generaliza con `map` y `reduce` para cualquier cantidad de partes y cursos.
