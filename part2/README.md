# Parte 2: Comunicándose con el servidor

Ejercicios de la parte 2 del curso [Full Stack Open](https://fullstackopen.com/es/part2).

| Proyecto | Ejercicios | Qué practica |
|---|---|---|
| [courseinfo](./courseinfo) | 2.1–2.5 | Renderizar colecciones con `map`, `key`, `reduce`, módulos |
| [phonebook](./phonebook) | 2.6–2.17 | Formularios controlados, filtrado, json-server, axios, `useEffect`, REST, servicios, manejo de errores, estilos |
| [countries](./countries) | 2.18–2.20 | APIs externas, filtrado local, `useEffect` con dependencias, variables de entorno |

`notes` es el ejemplo del material del curso y no forma parte de los ejercicios entregados.

## Cómo ejecutar

```bash
cd part2/<proyecto>
npm install
npm run dev
```

El phonebook además necesita el servidor de datos en otra terminal: `npm run server` (ver su README). Countries necesita una clave de OpenWeatherMap en `.env.local` para el clima (ver su README).

## Conceptos de la parte

- **Colecciones:** `map` para renderizar listas, con `key` estable (un `id`, no el índice) en el elemento que devuelve el `map`. `reduce`, `filter`, `find` y `some` para calcular a partir de arrays.
- **Módulos:** un componente por archivo, `export default` para el principal de cada módulo y exports nombrados para módulos con varias funciones.
- **Formularios controlados:** el valor del input vive en el estado y se actualiza con `onChange`; `preventDefault` en el `onSubmit`.
- **Comunicación con el servidor:** `json-server` como backend de desarrollo, `axios` para las solicitudes y `useEffect` para la carga inicial.
- **Promesas:** `.then` para el éxito y `.catch` para el error. Las funciones devuelven la promesa para que quien las llama decida qué pasa después.
- **REST:** GET, POST, PUT y DELETE sobre un recurso, centralizados en un módulo de servicios.
- **Estilos:** CSS con clases base y variantes, y notificaciones temporales.
