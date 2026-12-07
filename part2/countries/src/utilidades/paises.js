export const normalizarTexto = (texto) => texto.toLowerCase();

export const filtrarPaises = (paises, texto) => {
  const textoNormalizado = normalizarTexto(texto);
  return paises.filter((pais) =>
    normalizarTexto(pais.name.common).includes(textoNormalizado),
  );
};
