import axios from "axios";

const CLAVE_CLIMA = import.meta.env.VITE_CLAVE_CLIMA;

const urlBase = "https://api.openweathermap.org/data/2.5/weather";
const urlBaseIcono = "https://openweathermap.org/img/wn";

export const obtenerDatosClima = (latitud, longitud) =>
  axios
    .get(urlBase, {
      params: {
        lat: latitud,
        lon: longitud,
        units: "metric",
        lang: "es",
        appid: CLAVE_CLIMA,
      },
    })
    .then((respuesta) => respuesta.data);

export const urlIconoClima = (codigo) => `${urlBaseIcono}/${codigo}@2x.png`;
