import { useState } from "react";

/**
 * Muestra una anécdota y su cantidad de votos (singular o plural).
 * @param {{ content: string, votes: number }} props
 */
const Anecdote = ({ content, votes }) => {
  return (
    <>
      <p>{content}</p>
      <p>
        Has {votes} {votes === 1 ? "vote" : "votes"}
      </p>
    </>
  );
};

/** Datos fijos: viven fuera del componente porque no cambian entre renders. */
const anecdotes = [
  "If it hurts, do it more often.",
  "Adding manpower to a late software project makes it later!",
  "The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.",
  "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
  "Premature optimization is the root of all evil.",
  "Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.",
  "Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.",
  "The only way to go fast, is to go well.",
];
/** Votos iniciales: un 0 por anécdota, en el mismo índice que `anecdotes`. */
const initialVotes = Array(anecdotes.length).fill(0);

/**
 * Componente raíz. Estado: índice de la anécdota seleccionada y array de
 * votos. La anécdota más votada se deriva de los votos en cada render.
 */
const App = () => {
  const [selected, setSelected] = useState(0);
  const [votes, setVotes] = useState(initialVotes);

  const maxVotes = Math.max(...votes);
  const mostVotedIndex = votes.indexOf(maxVotes);
  const mostVotedAnecdote = anecdotes[mostVotedIndex];

  /** Devuelve un índice aleatorio entre 0 y anecdotes.length - 1. */
  const getRandomAnecdoteIndex = () =>
    Math.floor(Math.random() * anecdotes.length);

  const handleNextAnecdote = () => setSelected(getRandomAnecdoteIndex());

  /**
   * Suma un voto a la anécdota seleccionada respetando la inmutabilidad:
   * copia el array con spread, modifica la copia y la pasa al setter.
   */
  const handleVote = () => {
    const updatedVotes = [...votes];
    updatedVotes[selected] += 1;
    setVotes(updatedVotes);
  };

  return (
    <div>
      <h2>Anecdote Of The Day</h2>
      <Anecdote content={anecdotes[selected]} votes={votes[selected]} />
      <button onClick={handleVote}>Vote</button>
      <button onClick={handleNextAnecdote}>Next Anecdote</button>

      <h2>Anecdote with most votes</h2>
      {maxVotes !== 0 ? (
        <Anecdote content={mostVotedAnecdote} votes={maxVotes} />
      ) : (
        <p>There isn't a most voted anecdote yet</p>
      )}
    </div>
  );
};

export default App;
