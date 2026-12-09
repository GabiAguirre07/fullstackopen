# countries (datos de países)

Ejercicios **2.18–2.20**. Buscador de países: filtra por nombre, muestra la lista de coincidencias o el detalle de un país, y el clima actual de su capital.

## Ejecutar

```bash
npm install
npm run dev     # http://localhost:5173
npm run lint
```

### Clave de la API del clima (2.20)

El clima se obtiene de [OpenWeatherMap](https://openweathermap.org/), que requiere una clave personal (gratuita, se obtiene registrándose).

1. Crear un archivo **`.env.local`** en la raíz del proyecto (al lado de `package.json`) con una línea:
   ```
   VITE_CLAVE_CLIMA=tu-clave
   ```
2. Reiniciar `npm run dev` (Vite solo lee el archivo al arrancar).

`.env.local` está ignorado por git (`*.local` en `.gitignore`), así que la clave **no se sube al repositorio**. Sin la clave, la app funciona pero el clima muestra un mensaje de error.

## Funcionalidades

- **Búsqueda** por nombre sin distinguir mayúsculas, filtrando localmente la lista completa de países.
- Según la cantidad de coincidencias:
  - **más de 10** → pide especificar la búsqueda;
  - **entre 2 y 10** → lista con un botón **Mostrar** por país;
  - **1** → detalle del país;
  - **0** → aviso de que no hay coincidencias.
- **Detalle:** capital, área, idiomas, bandera y **clima actual** de la capital (temperatura, descripción, ícono y viento).
- **Volver** a la lista desde el detalle de un país elegido.
- **Estados de carga y error** para las dos APIs: sin conexión, clave inválida (401), no encontrado (404) o error desconocido.
- Territorios **sin capital, idiomas o coordenadas** (por ejemplo, la Antártida) se muestran sin romper la app y sin clima.

## Estructura

```
.env.local                   → clave de la API del clima (no se sube a git)
src/
├── main.jsx                 → monta <App />
├── App.jsx                  → estado, carga inicial, filtrado y handlers
├── componentes/
│   ├── Resultados.jsx       → decide qué mostrar según la búsqueda
│   ├── Paises.jsx           → lista de países con botón Mostrar
│   ├── Pais.jsx             → detalle de un país
│   └── Clima.jsx            → clima de la capital (estado y efecto propios)
├── servicios/
│   ├── paises.js            → API de países del curso
│   ├── clima.js             → API de OpenWeatherMap
│   └── errores.js           → interpreta los errores de axios
└── utilidades/
    ├── paises.js            → filtrado puro de países
    └── mensajes.js          → textos de la app
```

| Carpeta | Qué contiene | Regla |
|---|---|---|
| `componentes/` | Presentación | Reciben datos y handlers por props. `Clima` es la excepción: maneja su propio dato |
| `servicios/` | Comunicación con APIs | Lo único que conoce axios, las URLs, la clave y la forma de los errores |
| `utilidades/` | Funciones puras y textos | No usan React ni modifican nada |
| `App.jsx` | Estado principal y decisiones | Lo que usa estado o setters vive acá |

## APIs usadas

| API | Endpoint | Función | Para qué |
|---|---|---|---|
| Países del curso | `GET https://studies.cs.helsinki.fi/restcountries/api/all` | `obtenerPaises()` | Todos los países, una sola vez al cargar |
| OpenWeatherMap | `GET https://api.openweathermap.org/data/2.5/weather?lat=…&lon=…&units=metric&lang=es&appid=…` | `obtenerDatosClima(lat, lon)` | Clima actual de la capital |
| OpenWeatherMap | `https://openweathermap.org/img/wn/{código}@2x.png` | `urlIconoClima(código)` | Imagen del ícono del clima |

El endpoint `/api/name/{nombre}` de la API de países busca por **nombre completo**, no por coincidencia parcial. Por eso la búsqueda se hace localmente sobre `/api/all`.

### Datos de la API de países que se usan

| Propiedad de la API | Nombre en el código | Nota |
|---|---|---|
| `name.common` | `nombre` | |
| `capital` | `capitales` | Es un **array** (puede haber varias o ninguna) |
| `area` | `area` | km² |
| `languages` | `idiomas` | Es un **objeto** `{ código: nombre }`, se recorre con `Object.entries` |
| `flags` | `bandera` | `png` y `alt` (el `alt` puede faltar) |
| `capitalInfo.latlng` | `[latitud, longitud]` | Coordenadas **de la capital** (no `latlng`, que es el centro del país) |
| `cca3` | `codigo` | Código ISO de 3 letras, único por país: se usa como `key` |

## Estado de `App`

| Estado | Tipo | Qué guarda |
|---|---|---|
| `paises` | array o `null` | todos los países; `null` = todavía no llegaron |
| `busqueda` | string | valor del input |
| `paisElegido` | objeto o `null` | país elegido con "Mostrar"; `null` = ninguno |
| `mensajeError` | string o `null` | error de la carga de países |

**Derivados en cada render:** `estaCargando`, `busquedaRecortada` y `paisesFiltrados`.

`Clima` tiene su propio estado (`clima` y `mensajeError`) porque ese dato no lo necesita nadie más.

## Flujo

1. **Primer render:** `paises` es `null`, así que `Resultados` muestra "Cargando países…". El input ya se ve.
2. **Carga:** `useEffect` con `[]` pide `/api/all` una sola vez; `.then(setPaises)` guarda la lista y provoca un nuevo render.
3. **Búsqueda:** cada tecla ejecuta `handleCambioBusqueda`, que actualiza `busqueda` y deselecciona el país elegido. En el nuevo render se recalcula `paisesFiltrados`, y `Resultados` decide qué mostrar con guard clauses en este orden:
   `cargando → sin búsqueda → más de 10 → ninguno → país elegido → varios → uno`
4. **Mostrar:** el botón de cada fila llama a `onMostrarPais(pais)` con **su** país; `App` lo guarda en `paisElegido`.
5. **Detalle:** `Pais` desestructura el objeto y, si hay coordenadas, incluye `<Clima key={codigo} ... />`. La `key` hace que al cambiar de país se cree un `Clima` nuevo, con el estado vacío.
6. **Clima:** su `useEffect` depende de `[latitud, longitud]` y pide el clima de nuevo si cambian. Mientras tanto muestra "Cargando clima…"; si falla, muestra el error compuesto (operación + causa).

## Conceptos aplicados

- **Filtrado local como valor derivado** en vez de una búsqueda por cada tecla.
- **`null` vs `[]` vs `undefined`:** `null` = "todavía no hay" (puesto a propósito); `[]` = "no hay elementos"; `undefined` = "no existe" (lo que da JavaScript cuando falta una propiedad o posición). Un array vacío es *truthy*.
- **Regla de los hooks:** ningún `return` ni `if` antes de un hook.
- **Return temprano en el componente correcto:** las decisiones van en `Resultados` para no esconder el input.
- **Dependencias de `useEffect`:** lo que el efecto **usa** (las coordenadas), no lo que **produce** (`clima`).
- **`key` para reiniciar un componente.**
- **Desestructuración anidada** de objetos y arrays, con renombre y **valores por defecto**.
- **`Object.entries`** para recorrer un objeto como array de pares `[clave, valor]`.
- **Pasar vs. ejecutar funciones** en `onClick` y `.catch`.
- **Variables de entorno de Vite** (`VITE_` + `import.meta.env`) para no publicar la clave.
- **`params` de axios** para armar la query string.
