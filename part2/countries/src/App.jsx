import { useEffect, useState } from "react";
import { obtenerPaises } from "./servicios/paises";
import Resultados from "./componentes/Resultados";
import { filtrarPaises } from "./utilidades/paises";
import { causaError } from "./servicios/errores";
import {
  MENSAJE_ERROR_PAISES,
  mensajeErrorCompleto,
} from "./utilidades/mensajes";

/**
 * Componente raíz del buscador de países.
 * Estado: lista completa de países (null = todavía no llegó), texto de
 * búsqueda, país elegido desde la lista (null = ninguno) y mensaje de
 * error de la carga inicial.
 * La lista filtrada es un valor derivado: se recalcula en cada render.
 */
const App = () => {
  const [paises, setPaises] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [paisElegido, setPaisElegido] = useState(null);
  const [mensajeError, setMensajeError] = useState(null);

  // Carga inicial: trae todos los países una sola vez ([] = solo después
  // del primer render). El filtrado se hace localmente.
  useEffect(() => {
    obtenerPaises()
      .then(setPaises)
      .catch((error) =>
        setMensajeError(
          mensajeErrorCompleto(MENSAJE_ERROR_PAISES, causaError(error)),
        ),
      );
  }, []);

  // Sin países no hay nada que buscar: el error reemplaza toda la vista.
  // Va después de los hooks (regla de los hooks: siempre en el mismo orden).
  if (mensajeError) return <p>{mensajeError}</p>;

  // ---------- Valores derivados ----------
  const estaCargando = paises === null;
  const busquedaRecortada = busqueda.trim();
  const paisesFiltrados = estaCargando
    ? []
    : filtrarPaises(paises, busquedaRecortada);

  // Vuelve a la lista: deselecciona el país sin tocar la búsqueda.
  const limpiarPais = () => setPaisElegido(null);

  // Al cambiar la búsqueda, el país elegido deja de tener sentido.
  const handleCambioBusqueda = (event) => {
    limpiarPais();
    setBusqueda(event.target.value);
  };

  const handleMostrarPais = (pais) => setPaisElegido(pais);

  return (
    <div>
      <label>
        Encontrar países:
        <input value={busqueda} onChange={handleCambioBusqueda} />
      </label>
      <Resultados
        busqueda={busquedaRecortada}
        paises={paisesFiltrados}
        estaCargando={estaCargando}
        paisElegido={paisElegido}
        onMostrarPais={handleMostrarPais}
        onVolverPaises={limpiarPais}
      />
    </div>
  );
};

export default App;
