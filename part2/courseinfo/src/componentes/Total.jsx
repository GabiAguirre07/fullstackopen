const Total = ({ partes }) => {
  const total = partes.reduce(
    (acumulador, { ejercicios }) => acumulador + ejercicios,
    0,
  );
  return <p>Número de ejercicios {total}</p>;
};

export default Total;
