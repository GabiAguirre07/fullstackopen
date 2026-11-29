const Total = ({ partes }) => {
  const [
    { ejercicios: ejercicios1 },
    { ejercicios: ejercicios2 },
    { ejercicios: ejercicios3 },
  ] = partes;
  const total = ejercicios1 + ejercicios2 + ejercicios3;
  return (
    <div>
      <p>Número de ejercicios {total}</p>
    </div>
  );
};

export default Total;
