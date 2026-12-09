/** Forma de comparar textos: ignora mayúsculas. Privada del módulo. */
const normalizarTexto = (texto) => texto.toLowerCase();

/**
 * Países cuyo nombre común contiene el texto (sin distinguir mayúsculas).
 * Con el texto vacío devuelve todos, porque includes("") es true.
 * @param {Array<object>} paises
 * @param {string} texto Texto ya recortado.
 * @returns {Array<object>}
 */
export const filtrarPaises = (paises, texto) => {
  const textoNormalizado = normalizarTexto(texto);
  return paises.filter((pais) =>
    normalizarTexto(pais.name.common).includes(textoNormalizado),
  );
};
