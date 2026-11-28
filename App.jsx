import { useState, useEffect } from "react";

import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import Modal from "./components/Modal";

import "./App.css";

const WORDS = [
  "APPLE",
  "BRAIN",
  "CHAIR",
  "DREAM",
  "EARTH",
  "FLAME",
  "GRAPE",
  "HOUSE",
  "LIGHT",
  "MOUSE",
  "PLANT",
  "SMILE",
  "WATER",
  "WORLD",
  "TRAIN",
  "CLOUD",
  "NIGHT",
  "SWEET",
  "STONE",
  "HEART"
];

function getRandomWord() {
  return WORDS[
    Math.floor(Math.random() * WORDS.length)
  ];
}

function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remainingLetters = solution.split("");

  // First pass: find correct letters
  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
      remainingLetters[i] = null;
    }
  }

  // Second pass: find letters in wrong positions
  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") {
      continue;
    }

    const letterIndex = remainingLetters.indexOf(guess[i]);

    if (letterIndex !== -1) {
      result[i] = "present";
      remainingLetters[letterIndex] = null;
    }
  }

  return result;
}

function App() {
  const [solutionWord, setSolutionWord] = useState(getRandomWord);
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyStatuses, setKeyStatuses] = useState({});

  function handleKeyPress(key) {
    if (gameStatus !== "IN_PROGRESS") {
      return;
    }

    if (key === "ENTER") {
      submitGuess();
      return;
    }

    if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key);
    }
  }

  function submitGuess() {
    if (currentGuess.length !== 5) {
      return;
    }

    const guess = currentGuess;
    const result = evaluateGuess(guess, solutionWord);

    const newPastGuesses = [...pastGuesses, guess];
    const newEvaluations = [...evaluations, result];

    setPastGuesses(newPastGuesses);
    setEvaluations(newEvaluations);
    setCurrentGuess("");

    // Update virtual keyboard colors
    const newKeyStatuses = { ...keyStatuses };

    for (let i = 0; i < 5; i++) {
      const letter = guess[i];
      const status = result[i];

      const priority = {
        absent: 1,
        present: 2,
        correct: 3
      };

      const previousStatus = newKeyStatuses[letter];

      if (
        !previousStatus ||
        priority[status] > priority[previousStatus]
      ) {
        newKeyStatuses[letter] = status;
      }
    }

    setKeyStatuses(newKeyStatuses);

    // Win condition
    if (guess === solutionWord) {
      setGameStatus("WON");
      return;
    }

    // Loss condition
    if (newPastGuesses.length === 6) {
      setGameStatus("LOST");
    }
  }

  // Listen to physical keyboard
  useEffect(() => {
    function handleKeyDown(event) {
      const key = event.key.toUpperCase();

      if (key === "ENTER") {
        handleKeyPress("ENTER");
      } else if (key === "BACKSPACE") {
        handleKeyPress("BACKSPACE");
      } else if (/^[A-Z]$/.test(key)) {
        handleKeyPress(key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  function restartGame() {
    setSolutionWord(getRandomWord());
    setCurrentGuess("");
    setPastGuesses([]);
    setEvaluations([]);
    setGameStatus("IN_PROGRESS");
    setKeyStatuses({});
  }

  return (
  <div className="app">

    <h1>WORDLE</h1>

    <p className="subtitle">
      Guess the hidden 5-letter word in 6 attempts.
    </p>

    <GameBoard
      currentGuess={currentGuess}
      pastGuesses={pastGuesses}
      evaluations={evaluations}
    />

    <Keyboard
      onKeyPress={handleKeyPress}
      keyStatuses={keyStatuses}
    />

    <Modal
      gameStatus={gameStatus}
      solutionWord={solutionWord}
      onRestart={restartGame}
    />

  </div>
);
}

export default App;