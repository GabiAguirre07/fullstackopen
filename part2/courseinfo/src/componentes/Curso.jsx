import Cabecera from "./Cabecera";
import Contenido from "./Contenido";

const Curso = ({ curso: { nombre, partes } }) => {
  return (
    <>
      <Cabecera nombre={nombre} />
      <Contenido partes={partes} />
    </>
  );
};

export default Curso;
