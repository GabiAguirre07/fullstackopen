/**
 * Encabezado con el nombre del curso.
 * @param {{ nombre: string }} props
 */
const Header = ({ nombre }) => {
  return (
    <div>
      <h1>{nombre}</h1>
    </div>
  );
};

/**
 * Una parte del curso con su cantidad de ejercicios.
 * @param {{ parte: string, ejercicios: number }} props
 */
const Part = ({ parte, ejercicios }) => {
  return (
    <div>
      <p>
        {parte} {ejercicios}
      </p>
    </div>
  );
};

/**
 * Lista las tres partes del curso.
 * Desestructura el array por posición porque en este ejercicio (1.x)
 * todavía no se usa map; en part2/courseinfo se generaliza.
 * @param {{ partes: Array<{ nombre: string, ejercicios: number }> }} props
 */
const Content = ({ partes }) => {
  const [primera, segunda, tercera] = partes;
  return (
    <div>
      <Part parte={primera.nombre} ejercicios={primera.ejercicios} />
      <Part parte={segunda.nombre} ejercicios={segunda.ejercicios} />
      <Part parte={tercera.nombre} ejercicios={tercera.ejercicios} />
    </div>
  );
};

/**
 * Suma los ejercicios de las tres partes.
 * Desestructura cada objeto renombrando la propiedad (ejercicios: ejercicios1).
 * @param {{ partes: Array<{ ejercicios: number }> }} props
 */
const Total = ({ partes }) => {
  const [
    { ejercicios: ejercicios1 },
    { ejercicios: ejercicios2 },
    { ejercicios: ejercicios3 },
  ] = partes;
  const total = ejercicios1 + ejercicios2 + ejercicios3;
  return (
    <div>
      <p>Number of exercises {total}</p>
    </div>
  );
};

/**
 * Componente raíz: define los datos del curso y los reparte a los
 * componentes hijos por props.
 */
const App = () => {
  const curso = {
    nombre: "Half Stack application development",
    partes: [
      { nombre: "Fundamentals of React", ejercicios: 10 },
      {
        nombre: "Using props to pass data",
        ejercicios: 7,
      },
      { nombre: "State of a component", ejercicios: 14 },
    ],
  };

  return (
    <div>
      <Header nombre={curso.nombre}></Header>
      <Content partes={curso.partes}></Content>
      <Total partes={curso.partes}></Total>
    </div>
  );
};

export default App;
