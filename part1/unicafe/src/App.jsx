import { useState } from "react";

/**
 * Botón reutilizable.
 * @param {{ title: string, onClick: () => void }} props
 */
const Button = ({ title, onClick }) => (
  <button onClick={onClick}>{title}</button>
);

/**
 * Fila de la tabla de estadísticas: nombre y valor.
 * @param {{ text: string, statistic: number | string }} props
 */
const StatisticLine = ({ text, statistic }) => (
  <tr>
    <td>{text}</td>
    <td>{statistic}</td>
  </tr>
);

/**
 * Muestra las estadísticas de las opiniones.
 * Total, promedio y porcentaje positivo son valores derivados: se
 * calculan en cada render a partir de las props en vez de guardarse en
 * el estado. Si todavía no hay votos, hace un return temprano.
 * @param {{ good: number, neutral: number, bad: number }} props
 */
const Statistics = ({ good, neutral, bad }) => {
  const total = good + bad + neutral;
  const noVotes = "No feedback given";

  if (total === 0) return <p>{noVotes}</p>;

  const score = good - bad;
  const average = score / total;
  const positive = (good / total) * 100;

  return (
    <table>
      <tbody>
        <StatisticLine text="good" statistic={good} />
        <StatisticLine text="neutral" statistic={neutral} />
        <StatisticLine text="bad" statistic={bad} />
        <StatisticLine text="all" statistic={total} />
        <StatisticLine text="average" statistic={average.toFixed(2)} />
        <StatisticLine text="positive" statistic={`${positive.toFixed(2)} %`} />
      </tbody>
    </table>
  );
};

/**
 * Componente raíz: guarda un contador por tipo de opinión y pasa los
 * valores a Statistics.
 */
const App = () => {
  // guarda los clics de cada botón en su propio estado
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  /**
   * Fábrica de handlers. El parámetro externo (el setter) se pasa al armar
   * el JSX; la función devuelta es la que React ejecuta en cada clic.
   * Usa la forma setX(prev => ...) para sumar desde el valor anterior.
   * @param {(actualizar: (previo: number) => number) => void} setCounter
   * @returns {() => void}
   */
  const createIncrementHandler = (setCounter) => () =>
    setCounter((previousValue) => previousValue + 1);

  return (
    <div>
      <h1>give feedback</h1>
      <Button title="good" onClick={createIncrementHandler(setGood)} />
      <Button title="neutral" onClick={createIncrementHandler(setNeutral)} />
      <Button title="bad" onClick={createIncrementHandler(setBad)} />

      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  );
};

export default App;
