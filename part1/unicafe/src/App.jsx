import { useState } from "react";

const Button = ({ title, onClick }) => (
  <button onClick={onClick}>{title}</button>
);

const StatisticLine = ({ text, statistic }) => (
  <tr>
    <td>{text}</td>
    <td>{statistic}</td>
  </tr>
);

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

const App = () => {
  // guarda los clics de cada botón en su propio estado
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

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
