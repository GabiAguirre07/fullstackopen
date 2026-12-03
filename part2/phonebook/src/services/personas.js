import axios from "axios";
const urlBase = "http://localhost:3001/personas";

const obtenerPersonas = () =>
  axios.get(urlBase).then((response) => response.data);

const crearPersona = (nuevaPersona) =>
  axios.post(urlBase, nuevaPersona).then((response) => response.data);

const actualizarPersona = (id, personaModificada) =>
  axios
    .put(`${urlBase}/${id}`, personaModificada)
    .then((response) => response.data);

const eliminarPersona = (id) => axios.delete(`${urlBase}/${id}`);

export default {
  obtenerPersonas,
  crearPersona,
  actualizarPersona,
  eliminarPersona,
};
