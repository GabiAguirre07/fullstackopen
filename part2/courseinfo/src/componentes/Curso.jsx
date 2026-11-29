import Cabecera from "./Cabecera";
import Contenido from "./Contenido";
import Total from "./Total";

const Curso = ({ curso: { nombre, partes } }) => {
  return (
    <article>
      <Cabecera nombre={nombre} />
      <Contenido partes={partes} />
      <Total partes={partes} />
    </article>
  );
};

export default Curso;
