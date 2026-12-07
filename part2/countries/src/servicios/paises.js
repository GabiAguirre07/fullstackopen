import axios from "axios";

export const obtenerPaises = () => {
  return axios
    .get(`https://studies.cs.helsinki.fi/restcountries/api/all`)
    .then((respuesta) => respuesta.data);
};
