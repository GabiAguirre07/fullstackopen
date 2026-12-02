export const normalizarNombre = (nombre) => nombre.toLowerCase();

const contarLetras = (texto) => texto.replace(/\P{L}/gu, "").length;

export const esNombreValido = (nombre) =>
  /^[\p{L} ]+$/u.test(nombre) && contarLetras(nombre) >= 3;

export const normalizarNumero = (numero) => numero.replace(/\D/g, "");

export const esNumeroValido = (numero) => /^54\d{11}$/.test(numero);

export const formatearNumero = (numero) =>
  numero.replace(/^(\d{2})(\d)(\d{4})(\d{2})(\d{4})$/, "+$1-$2-$3-$4-$5");

export const filtrarPersonas = (personas, filtro) => {
  const filtroNormalizado = normalizarNombre(filtro);
  return personas.filter(({ nombre }) =>
    normalizarNombre(nombre).includes(filtroNormalizado),
  );
};
