import Parte from "./Parte";

/**
 * Lista de partes de un curso. Usa map con el id de cada parte como key.
 * @param {{ partes: Array<{ id: number, nombre: string, ejercicios: number }> }} props
 */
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
