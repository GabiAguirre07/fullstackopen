/**
 * Acceso a la API de OpenWeatherMap. La clave se lee de la variable de
 * entorno VITE_CLAVE_CLIMA (archivo .env.local, ignorado por git).
 */
import axios from "axios";

const CLAVE_CLIMA = import.meta.env.VITE_CLAVE_CLIMA;

const urlBase = "https://api.openweathermap.org/data/2.5/weather";
const urlBaseIcono = "https://openweathermap.org/img/wn";

/**
 * Clima actual en unas coordenadas, en grados Celsius y en español.
 * axios arma la query string a partir de `params`.
 * @param {number} latitud
 * @param {number} longitud
 * @returns {Promise<object>} Datos del clima (response.data).
 */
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

/**
 * URL de la imagen de un ícono del clima. No descarga nada: el <img>
 * la carga solo.
 * @param {string} codigo Código del ícono, por ejemplo "10d".
 * @returns {string}
 */
export const urlIconoClima = (codigo) => `${urlBaseIcono}/${codigo}@2x.png`;
