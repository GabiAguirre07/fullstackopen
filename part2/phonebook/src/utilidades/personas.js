export const normalizarNombre = (nombre) => nombre.toLowerCase();

const contarLetras = (texto) => texto.replace(/\P{L}/gu, "").length;

export const esNombreValido = (nombre) =>
  /^[\p{L} ]+$/u.test(nombre) && contarLetras(nombre) >= 3;

export const normalizarNumero = (numero) => numero.replace(/\D/g, "");

export const esNumeroArgentinoValido = (numero) => /^\d{10}$/.test(numero);

export const filtrarPersonas = (personas, filtro) => {
  const filtroNormalizado = normalizarNombre(filtro);
  return personas.filter(({ nombre }) =>
    normalizarNombre(nombre).includes(filtroNormalizado),
  );
};
