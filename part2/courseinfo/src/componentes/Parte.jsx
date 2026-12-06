/**
 * Una parte del curso como ítem de lista (<li> dentro del <ul> de Contenido).
 * @param {{ nombre: string, ejercicios: number }} props
 */
const Parte = ({ nombre, ejercicios }) => {
  return (
    <li>
      {nombre} {ejercicios}
    </li>
  );
};

export default Parte;
