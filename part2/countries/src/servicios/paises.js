import axios from "axios";

const urlBase = "https://studies.cs.helsinki.fi/restcountries/api";

export const obtenerPaises = () =>
  axios.get(`${urlBase}/all`).then((respuesta) => respuesta.data);
