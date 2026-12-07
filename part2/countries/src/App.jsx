import { useEffect, useState } from "react";
import { obtenerPaises } from "./servicios/paises";
import Resultados from "./componentes/Resultados";
import { filtrarPaises } from "./utilidades/paises";
const App = () => {
  const [paises, setPaises] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    obtenerPaises().then(setPaises);
  }, []);

  const estaCargando = paises === null;
  const busquedaRecortada = busqueda.trim();
  const paisesFiltrados = estaCargando
    ? []
    : filtrarPaises(paises, busquedaRecortada);

  const handleCambioBusqueda = (event) => {
    setBusqueda(event.target.value);
  };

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
      />
    </div>
  );
};

export default App;
