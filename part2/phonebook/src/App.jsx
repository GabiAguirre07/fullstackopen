import { useEffect, useState } from "react";
import axios from "axios";
import FiltroBusqueda from "./componentes/FiltroBusqueda";
import FormularioPersona from "./componentes/FormularioPersona";
import Personas from "./componentes/Personas";
import {
  esNombreValido,
  normalizarNombre,
  normalizarNumero,
  esNumeroValido,
  formatearNumero,
  filtrarPersonas,
} from "./utilidades/personas";

const App = () => {
  const [personas, setPersonas] = useState([]);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoNumero, setNuevoNumero] = useState("");
  const [filtroNombre, setFiltroNombre] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:3001/personas")
      .then((response) => setPersonas(response.data));
  }, []);

  const filtroRecortado = filtroNombre.trim();
  const personasFiltradas = filtrarPersonas(personas, filtroRecortado);

  const nuevoNombreRecortado = nuevoNombre.trim();
  const nuevoNombreNormalizado = normalizarNombre(nuevoNombreRecortado);
  const esNombreInvalido = !esNombreValido(nuevoNombreRecortado);

  const nuevoNumeroNormalizado = normalizarNumero(nuevoNumero);
  const nuevoNumeroFormateado = formatearNumero(nuevoNumeroNormalizado);
  const esNumeroInvalido = !esNumeroValido(nuevoNumeroNormalizado);

  const mostrarSinCoincidencias =
    personasFiltradas.length === 0 && filtroRecortado !== "";

  const formularioInvalido = esNombreInvalido || esNumeroInvalido;

  const mostrarErrorNombre = esNombreInvalido && nuevoNombre !== "";
  const mostrarErrorNumero = esNumeroInvalido && nuevoNumero !== "";

  const handleCambioValor = (setNuevoValor) => (event) =>
    setNuevoValor(event.target.value);

  const handleAgregarPersona = (event) => {
    event.preventDefault();

    if (formularioInvalido) return;

    const yaExisteNombre = personas.some(
      ({ nombre }) => normalizarNombre(nombre) === nuevoNombreNormalizado,
    );

    const yaExisteNumero = personas.some(
      ({ numero }) => normalizarNumero(numero) === nuevoNumeroNormalizado,
    );

    if (yaExisteNombre) {
      window.alert(
        `${nuevoNombreRecortado} ya fue agregado a la agenda telefónica`,
      );
      return;
    }
    if (yaExisteNumero) {
      window.alert(
        `${nuevoNumeroFormateado} ya fue agregado a la agenda telefónica`,
      );
      return;
    }

    setPersonas(
      personas.concat({
        nombre: nuevoNombreRecortado,
        numero: nuevoNumeroFormateado,
      }),
    );
    setNuevoNombre("");
    setNuevoNumero("");
  };

  return (
    <div>
      <h1>Agenda Telefónica</h1>

      <FiltroBusqueda
        filtro={filtroNombre}
        onCambioFiltro={handleCambioValor(setFiltroNombre)}
      />

      <FormularioPersona
        onAgregarPersona={handleAgregarPersona}
        onCambioNombre={handleCambioValor(setNuevoNombre)}
        onCambioNumero={handleCambioValor(setNuevoNumero)}
        nuevoNombre={nuevoNombre}
        nuevoNumero={nuevoNumero}
        mostrarErrorNombre={mostrarErrorNombre}
        mostrarErrorNumero={mostrarErrorNumero}
        formularioInvalido={formularioInvalido}
      />

      <Personas
        mostrarSinCoincidencias={mostrarSinCoincidencias}
        personas={personasFiltradas}
      />
    </div>
  );
};

export default App;
