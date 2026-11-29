import Cabecera from "./Cabecera";
import Contenido from "./Contenido";
import Total from "./Total";

const Curso = ({ curso: { nombre, partes } }) => {
  return (
    <>
      <Cabecera nombre={nombre} />
      <Contenido partes={partes} />
      <Total partes={partes} />
    </>
  );
};

export default Curso;
