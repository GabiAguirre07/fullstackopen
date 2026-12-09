/** Acceso a la API de países del curso (studies.cs.helsinki.fi). */
import axios from "axios";

const urlBase = "https://studies.cs.helsinki.fi/restcountries/api";

/** GET /all: se resuelve con el array de todos los países. */
export const obtenerPaises = () =>
  axios.get(`${urlBase}/all`).then((respuesta) => respuesta.data);
