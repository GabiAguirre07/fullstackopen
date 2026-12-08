import { useEffect, useState } from "react";
import { obtenerPaises } from "./servicios/paises";
import Resultados from "./componentes/Resultados";
import { filtrarPaises } from "./utilidades/paises";

const App = () => {
  const [paises, setPaises] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [paisElegido, setPaisElegido] = useState(null);

  useEffect(() => {
    obtenerPaises().then(setPaises);
  }, []);

  const estaCargando = paises === null;
  const busquedaRecortada = busqueda.trim();
  const paisesFiltrados = estaCargando
    ? []
    : filtrarPaises(paises, busquedaRecortada);

  const limpiarPais = () => setPaisElegido(null);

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
