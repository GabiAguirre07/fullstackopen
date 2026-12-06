# anecdotes

Ejercicios **1.12–1.14**. Muestra una anécdota de programación al azar, permite votarla y muestra la anécdota con más votos.

## Ejecutar

```bash
npm install
npm run dev
```

## Estructura

Todo está en `src/App.jsx`:

```
anecdotes, initialVotes  → datos fijos, fuera del componente
App                      → estado: anécdota seleccionada y votos
├── Anecdote             → anécdota del día
└── Anecdote             → anécdota más votada (o mensaje si no hay votos)
```

## Estado

| Estado | Tipo | Qué guarda |
|---|---|---|
| `selected` | number | índice de la anécdota que se muestra |
| `votes` | number[] | votos de cada anécdota, en el mismo índice que `anecdotes` |

**Derivados en cada render:** `maxVotes` (máximo del array), `mostVotedIndex` y `mostVotedAnecdote`.

## Flujo

- **Next Anecdote:** `handleNextAnecdote` elige un índice al azar con `getRandomAnecdoteIndex` y lo guarda en `selected`.
- **Vote:** `handleVote` copia el array de votos, suma uno en la posición seleccionada y pasa la copia al setter.

## Conceptos aplicados

- **Constantes fuera del componente:** `anecdotes` e `initialVotes` no cambian entre renders, así que no se recrean.
- **Inmutabilidad con arrays:** `const updatedVotes = [...votes]` → modificar la copia → `setVotes(updatedVotes)`. Mutar `votes` directamente no dispararía el re-render.
- **Arrays paralelos:** `anecdotes[i]` y `votes[i]` hablan de la misma anécdota.
- **Spread como argumentos:** `Math.max(...votes)`.
- **Renderizado condicional con ternario:** mientras no haya votos, se muestra un mensaje en lugar de la más votada.
- **Singular/plural:** `votes === 1 ? "vote" : "votes"`.
- **Fragment (`<>...</>`):** `Anecdote` devuelve dos `<p>` sin un contenedor que no aporte significado.
