import Parte from "./Parte";

const Contenido = ({ partes }) => {
  return (
    <ul>
      {partes.map((parte) => (
        <Parte
          key={parte.id}
          nombre={parte.nombre}
          ejercicios={parte.ejercicios}
        />
      ))}
    </ul>
  );
};

export default Contenido;
