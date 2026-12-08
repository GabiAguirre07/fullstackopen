import { useEffect, useState } from "react";
import { obtenerDatosClima, urlIconoClima } from "../servicios/clima";

const MENSAJE_ERROR_CLIMA = "Error al obtener los datos del clima";

const Clima = ({ nombreCapital, latitud, longitud }) => {
  const [clima, setClima] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerDatosClima(latitud, longitud)
      .then(setClima)
      .catch(() => setError(MENSAJE_ERROR_CLIMA));
  }, [latitud, longitud]);

  const estaCargando = clima === null;

  if (error) return <p>{error}</p>;
  if (estaCargando) return <p>Cargando clima...</p>;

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
