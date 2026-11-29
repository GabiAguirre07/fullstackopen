import Curso from "./componentes/Curso";

const cursos = [
  {
    nombre: "Half Stack application development",
    id: 1,
    partes: [
      {
        nombre: "Fundamentals of React",
        ejercicios: 10,
        id: 1,
      },
      {
        nombre: "Using props to pass data",
        ejercicios: 7,
        id: 2,
      },
      {
        nombre: "State of a component",
        ejercicios: 14,
        id: 3,
      },
      {
        nombre: "Redux",
        ejercicios: 11,
        id: 4,
      },
    ],
  },
  {
    nombre: "Node.js",
    id: 2,
    partes: [
      {
        nombre: "Routing",
        ejercicios: 3,
        id: 1,
      },
      {
        nombre: "Middlewares",
        ejercicios: 7,
        id: 2,
      },
    ],
  },
];

const App = () => {
  return (
    <div>
      <h1>Web development curriculum</h1>
      {cursos.map((curso) => (
        <Curso key={curso.id} curso={curso} />
      ))}
    </div>
  );
};

export default App;
