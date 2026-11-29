import Curso from "./componentes/Curso";

const App = () => {
  const curso = {
    id: 1,
    nombre: "Half Stack application development",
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
    ],
  };

  return <Curso curso={curso} />;
};

export default App;
