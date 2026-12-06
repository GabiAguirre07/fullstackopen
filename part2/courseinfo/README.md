# courseinfo (parte 2)

Ejercicios **2.1–2.5**. Generalización del courseinfo de la parte 1: muestra **varios cursos**, cada uno con **cualquier cantidad de partes** y su total de ejercicios.

## Ejecutar

```bash
npm install
npm run dev
```

## Estructura

```
src/
├── App.jsx              → datos `cursos` y un <Curso /> por curso
└── componentes/
    ├── Curso.jsx        → <article>: Cabecera + Contenido + Total
    ├── Cabecera.jsx     → nombre del curso (<h2>)
    ├── Contenido.jsx    → <ul> con una <Parte /> por parte
    ├── Parte.jsx        → <li> con nombre y ejercicios
    └── Total.jsx        → suma de ejercicios con reduce
```

## Flujo de datos

```
cursos (constante en App.jsx)
  └─ map → <Curso key={curso.id} curso={curso} />
       ├─ <Cabecera nombre={nombre} />
       ├─ <Contenido partes={partes} />
       │    └─ map → <Parte key={parte.id} nombre ejercicios />
       └─ <Total partes={partes} />
```

`Curso` recibe la entidad completa y le pasa a cada hijo **solo lo que necesita**.

## Conceptos aplicados

- **`map` para listas** y **`key` estable**: el `id` de cada curso y de cada parte, ubicada en el elemento que devuelve el `map`, no dentro del componente hijo. La key solo tiene que ser única entre hermanos.
- **`reduce` con valor inicial:** `partes.reduce((acumulador, { ejercicios }) => acumulador + ejercicios, 0)`.
- **Desestructuración anidada de props:** `({ curso: { nombre, partes } })`.
- **Constante fuera del componente:** `cursos` no cambia entre renders.
- **Módulos:** un componente por archivo en `src/componentes`, con `export default`.
- **HTML semántico:** `<article>` para cada curso (bloque autocontenido que se repite), `<ul>`/`<li>` para las partes.

## Diferencias con la parte 1

| Parte 1 | Parte 2 |
|---|---|
| Un curso, exactamente 3 partes | Varios cursos, cualquier cantidad de partes |
| Desestructuración por posición | `map` y `reduce` |
| Todo en `App.jsx` | Un componente por archivo |
