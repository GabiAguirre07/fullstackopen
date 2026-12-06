/**
 * Reglas puras sobre personas: normalizar, validar, formatear y filtrar.
 * Ninguna función depende de React ni modifica nada externo.
 */

/**
 * Forma de comparar nombres: ignora mayúsculas. Se aplica a los dos lados
 * de cada comparación (lo guardado y lo ingresado).
 * @param {string} nombre
 * @returns {string}
 */
export const normalizarNombre = (nombre) => nombre.toLowerCase();

/**
 * Cantidad de letras de un texto (\P{L} = todo lo que no es letra).
 * Privada del módulo: solo la usa esNombreValido.
 * @param {string} texto
 * @returns {number}
 */
const contarLetras = (texto) => texto.replace(/\P{L}/gu, "").length;

/**
 * Un nombre es válido si tiene solo letras (de cualquier idioma) y
 * espacios, y al menos 3 letras. Recibe el nombre ya recortado.
 * @param {string} nombre
 * @returns {boolean}
 */
export const esNombreValido = (nombre) =>
  /^[\p{L} ]+$/u.test(nombre) && contarLetras(nombre) >= 3;

/**
 * Deja solo los dígitos de un número. Sirve para validar y para comparar
 * duplicados sin importar guiones, espacios o el signo +.
 * @param {string} numero
 * @returns {string}
 */
export const normalizarNumero = (numero) => numero.replace(/\D/g, "");

/**
 * Formato aceptado: código de país 54 seguido de 11 dígitos (13 en total).
 * Recibe el número ya normalizado.
 * @param {string} numero
 * @returns {boolean}
 */
export const esNumeroValido = (numero) => /^54\d{11}$/.test(numero);

/**
 * Formato canónico para guardar y mostrar: +54-9-4345-32-3521.
 * Cada grupo de captura ( ) se reinserta con $1, $2, etc. Recibe el
 * número normalizado; si no tiene 13 dígitos lo devuelve sin cambios.
 * @param {string} numero
 * @returns {string}
 */
export const formatearNumero = (numero) =>
  numero.replace(/^(\d{2})(\d)(\d{4})(\d{2})(\d{4})$/, "+$1-$2-$3-$4-$5");

/**
 * Personas cuyo nombre contiene el filtro (sin distinguir mayúsculas).
 * Con el filtro vacío devuelve todas, porque includes("") es true.
 * @param {Array<{ nombre: string }>} personas
 * @param {string} filtro Filtro ya recortado.
 * @returns {Array<object>}
 */
export const filtrarPersonas = (personas, filtro) => {
  const filtroNormalizado = normalizarNombre(filtro);
  return personas.filter(({ nombre }) =>
    normalizarNombre(nombre).includes(filtroNormalizado),
  );
};
