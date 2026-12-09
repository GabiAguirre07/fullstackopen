import { useEffect, useState } from "react";
import { obtenerDatosClima, urlIconoClima } from "../servicios/clima";
import { causaError } from "../servicios/errores";
import {
  MENSAJE_ERROR_CLIMA,
  mensajeErrorCompleto,
} from "../utilidades/mensajes";

/**
 * Clima actual de la capital. Tiene su propio estado y su propio efecto
 * porque el dato solo le importa a este componente.
 * @param {object} props
 * @param {string} props.nombreCapital
 * @param {number} props.latitud
 * @param {number} props.longitud
 */
const Clima = ({ nombreCapital, latitud, longitud }) => {
  const [clima, setClima] = useState(null);
  const [mensajeError, setMensajeError] = useState(null);

  // Depende de las coordenadas: pide el clima de nuevo si cambian.
  // (Depender de `clima`, que el propio efecto modifica, causaría un loop.)
  useEffect(() => {
    obtenerDatosClima(latitud, longitud)
      .then(setClima)
      .catch((error) =>
        setMensajeError(
          mensajeErrorCompleto(MENSAJE_ERROR_CLIMA, causaError(error)),
        ),
      );
  }, [latitud, longitud]);

  const estaCargando = clima === null;

  // El error va primero: si falla, clima sigue en null y se vería
  // "Cargando" para siempre.
  if (mensajeError) return <p>{mensajeError}</p>;
  if (estaCargando) return <p>Cargando clima...</p>;

  // Recién ahora es seguro desestructurar: clima ya no es null.
  const {
    main: { temp: temperatura },
    wind: { speed: velocidadViento },
    weather: [{ icon: codigo, description: descripcion }],
  } = clima;

  return (
    <article>
      <h2>Clima en {nombreCapital}</h2>
      <p>Descripción: {descripcion}</p>
      <p>Temperatura: {temperatura} °C</p>
      <img src={urlIconoClima(codigo)} alt={descripcion} />
      <p>Viento: {velocidadViento} m/s</p>
    </article>
  );
};

export default Clima;
