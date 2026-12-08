/**
 * Acceso al backend (json-server en el puerto 3001, recurso /personas).
 * Cada función devuelve una promesa; las que reciben datos del servidor
 * se resuelven directamente con response.data.
 */
import axios from "axios";
const urlBase = "http://localhost:3001/personas";

/** GET /personas: se resuelve con el array de personas. */
const obtenerPersonas = () =>
  axios.get(urlBase).then((response) => response.data);

/** POST /personas: se resuelve con la persona creada (ya con su id). */
const crearPersona = (nuevaPersona) =>
  axios.post(urlBase, nuevaPersona).then((response) => response.data);

/** PUT /personas/:id: se resuelve con la persona actualizada. */
const actualizarPersona = (id, personaModificada) =>
  axios
    .put(`${urlBase}/${id}`, personaModificada)
    .then((response) => response.data);

/**
 * DELETE /personas/:id. No extrae data porque nadie usa la respuesta
 * (un backend REST suele responder 204 sin cuerpo).
 */
const eliminarPersona = (id) => axios.delete(`${urlBase}/${id}`);

export default {
  obtenerPersonas,
  crearPersona,
  actualizarPersona,
  eliminarPersona,
};
