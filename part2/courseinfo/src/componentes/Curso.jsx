import Cabecera from "./Cabecera";
import Contenido from "./Contenido";
import Total from "./Total";

/**
 * Un curso completo: título, partes y total de ejercicios.
 * Recibe la entidad entera (desestructuración anidada) y le pasa a cada
 * hijo solo lo que necesita. <article> porque es un bloque autocontenido
 * que se repite.
 * @param {{ curso: { nombre: string, partes: Array<{ id: number, nombre: string, ejercicios: number }> } }} props
 */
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
