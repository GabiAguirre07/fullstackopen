/**
 * Total de ejercicios de un curso. Se calcula con reduce, con valor
 * inicial 0 y desestructurando cada parte en el parámetro.
 * @param {{ partes: Array<{ ejercicios: number }> }} props
 */
const Total = ({ partes }) => {
  const total = partes.reduce(
    (acumulador, { ejercicios }) => acumulador + ejercicios,
    0,
  );
  return <p>Número de ejercicios {total}</p>;
};

export default Total;
