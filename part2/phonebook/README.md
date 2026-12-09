# phonebook (agenda telefónica)

Ejercicios **2.6–2.17**. Agenda que permite buscar, agregar, actualizar y eliminar personas, guardándolas en un backend de desarrollo (`json-server`).

## Ejecutar

Hacen falta **dos terminales** dentro de `part2/phonebook`:

```bash
npm install

# Terminal 1: servidor de datos (http://localhost:3001/personas, lee y escribe db.json)
npm run server

# Terminal 2: la app (http://localhost:5173)
npm run dev
```

`npm run lint` revisa el código con ESLint.

## Funcionalidades

- **Filtrar** la lista por nombre, sin distinguir mayúsculas.
- **Agregar** una persona con nombre y número.
- **Actualizar** el número si el nombre ya existe, previa confirmación.
- **Eliminar** una persona, previa confirmación.
- **Validaciones en vivo:** nombre de al menos 3 letras (solo letras y espacios) y número con código de país 54 (13 dígitos). El botón se deshabilita mientras el formulario es inválido.
- **Rechazo de duplicados:** no se puede repetir un número.
- **Notificaciones** temporales (5 s) de éxito (verde) y de error (rojo).
- **Errores del servidor:** distingue sin conexión, persona inexistente (404) y error desconocido. Si la persona ya no existe en el servidor, se quita de la lista.

## Estructura

```
db.json                      → datos que sirve json-server
src/
├── main.jsx                 → monta <App /> e importa index.css
├── index.css                → estilos de las notificaciones
├── App.jsx                  → estado, valores derivados, flujos y handlers
├── componentes/
│   ├── Notificacion.jsx     → mensaje temporal de éxito o error
│   ├── FiltroBusqueda.jsx   → input del filtro
│   ├── FormularioPersona.jsx→ formulario de alta/actualización
│   ├── Personas.jsx         → lista (o aviso "sin coincidencias")
│   └── Persona.jsx          → un ítem con su botón Eliminar
├── servicios/
│   ├── personas.js          → solicitudes HTTP con axios (GET, POST, PUT, DELETE)
│   └── errores.js           → interpreta los errores de axios
└── utilidades/
    ├── personas.js          → reglas puras: normalizar, validar, formatear, filtrar
    └── mensajes.js          → textos de alertas, confirmaciones y notificaciones
```

### Criterio de separación

| Carpeta | Qué contiene | Regla |
|---|---|---|
| `componentes/` | Presentación | Reciben datos y handlers por props; no calculan reglas de negocio |
| `servicios/` | Comunicación con el servidor | Lo único que conoce axios, las URLs y la forma de sus errores |
| `utilidades/` | Funciones puras | Reciben datos y devuelven un valor; no usan React ni modifican nada |
| `App.jsx` | Estado y decisiones | Lo que usa estado o setters vive acá |

## Modelo de datos

Cada persona en `db.json` y en el estado:

```json
{ "id": "1", "nombre": "Arto Hellas", "numero": "+54-8-1251-84-4327" }
```

El `id` lo genera `json-server` al crear la persona.

### Tres formas de un mismo dato

| Forma | Ejemplo | Para qué se usa |
|---|---|---|
| Lo que escribe el usuario | ` Arto HELLAS ` / `54 9 4345 32 3521` | Valor del input |
| **Normalizada** | `arto hellas` / `5494345323521` | Validar y comparar duplicados |
| **Guardada / mostrada** | `Arto Hellas` / `+54-9-4345-32-3521` | Estado, servidor y pantalla |

El nombre se guarda **recortado** (sin espacios en los extremos) y respetando mayúsculas. El número se guarda **formateado** para que la lista sea consistente.

## Estado de `App`

| Estado | Tipo | Qué guarda |
|---|---|---|
| `personas` | array | personas cargadas del servidor |
| `nuevoNombre` | string | valor del input Nombre |
| `nuevoNumero` | string | valor del input Número |
| `filtroNombre` | string | valor del input del filtro |
| `notificacion` | `{ tipo, mensaje }` o `null` | notificación visible; `null` = ninguna |

Todo lo demás (lista filtrada, validaciones, si mostrar errores, persona existente, número repetido) son **valores derivados** que se recalculan en cada render.

## Flujos principales

### Carga inicial

`useEffect` con `[]` se ejecuta una vez después del primer render: `obtenerPersonas()` → `setPersonas`.

### Envío del formulario (`handleAgregarPersona`)

Guard clauses, en este orden:

1. Formulario inválido → no hace nada (el botón ya está deshabilitado; esto cubre el envío con Enter).
2. Número repetido → `alert` y salir.
3. Nombre existente → `confirm`:
   - si se cancela, salir;
   - si se acepta, `actualizarNumeroPersonaExistente()` (PUT) y salir.
4. Si no → `agregarNuevaPersona()` (POST).

Cada flujo **devuelve su promesa**, y el handler encadena qué pasa después:

- `.then` → limpiar campos + notificación de éxito.
- `.catch` → notificación de error con la causa y, si fue 404, quitar a la persona del estado.

### Eliminación (`handleEliminarPersona`)

`confirm` → `eliminarPersona()` (DELETE y quitar del estado) → notificación de éxito, o de error con su causa. Con 404 también se quita del estado.

### Notificaciones

`mostrarNotificacion` guarda `{ tipo, mensaje }` y programa con `setTimeout` que vuelva a `null` a los 5 segundos. `Notificacion` no renderiza nada si recibe `null`. La clase CSS combina la base `notificacion` con la variante `exito` o `error`.

### Manejo de errores

`servicios/errores.js` interpreta el error de axios:

| Situación | `error.response` | Resultado de `causaError` |
|---|---|---|
| Servidor caído / sin red | `undefined` | `MENSAJE_SIN_CONEXION` |
| La persona no existe (404) | `{ status: 404 }` | `MENSAJE_404_NO_ENCONTRADO` |
| Otro error | `{ status: ... }` | `MENSAJE_ERROR_DESCONOCIDO` |

El mensaje final se arma con `mensajeErrorCompleto(operación, causa)`, por ejemplo: *"Error al actualizar el número de Ana. La persona ingresada no se encuentra registrada en el sistema"*.

## API usada (json-server)

| Método | URL | Función del servicio | Respuesta |
|---|---|---|---|
| GET | `/personas` | `obtenerPersonas()` | array de personas |
| POST | `/personas` | `crearPersona(persona)` | persona creada con `id` |
| PUT | `/personas/:id` | `actualizarPersona(id, persona)` | persona actualizada |
| DELETE | `/personas/:id` | `eliminarPersona(id)` | (no se usa) |

## Conceptos aplicados

- **Formularios controlados** y fábrica de handlers `handleCambioValor(setter)`.
- **Valores derivados** en lugar de estado duplicado.
- **Guard clauses** (return temprano) en los handlers.
- **`find` vs `some`:** `some` para preguntas sí/no; `find` cuando se necesita el objeto (su `id` para el PUT).
- **Actualización desde el estado previo** (`setPersonas(personasPrevias => ...)`), necesaria dentro de los `.then`, que se ejecutan después del render que los creó.
- **Inmutabilidad:** `concat`, `map` y `filter` devuelven arrays nuevos; el spread `{ ...persona, numero }` copia y modifica un objeto.
- **Pasar funciones vs. ejecutarlas:** `.then(limpiarCampos)` pasa la función; `() => f(x)` la envuelve cuando hay que ignorar o cambiar el argumento.
- **Closures:** los handlers y flujos usan los valores del render en que se crearon.
- **Expresiones regulares** para validar y normalizar (`\p{L}`, `\D`, grupos de captura).
- **HTML semántico y accesible:** `<label>` envolviendo cada `<input>`, `<section>` para la lista.
