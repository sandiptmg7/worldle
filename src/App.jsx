import Board from "./Board";
import Keyboard from "./Keyboard";
import GameOverDialog from "./GameOverDialog";
import { useEffect, useState } from "react";
import { pickWord } from "./Words.js";
import { getKeyStatuses } from "./evaluate.js";

export default function App() {
    const [solutionWord, setSolutionWord] = useState(pickWord());
    const [currentGuess, setCurrentGuess] = useState("");
    const [pastGuesses, setPastGuesses] = useState([]);
    const [gameStatus, setGameStatus] = useState("IN_PROGRESS");

    const keyStatuses = getKeyStatuses(pastGuesses, solutionWord);

    let message;

    if (gameStatus === "WON") {
    message = `You win! Correct word: ${solutionWord}`;
    } else if (gameStatus === "LOST") {
    message = `You lose! Correct word is ${solutionWord}`;
    } else {
    message = `Guess ${pastGuesses.length + 1} of 6`;
    }

    function newGame() {
        setSolutionWord(pickWord());
        setCurrentGuess("");
        setPastGuesses([]);
        setGameStatus("IN_PROGRESS");
    }

    function typeLetter(letter) {
        if (currentGuess.length < 5) {
            setCurrentGuess(currentGuess + letter);
        }
    }

    function deleteLetter() {
        setCurrentGuess(currentGuess.slice(0, -1));
    }

    function submitGuess() {
        if (currentGuess.length < 5) {
            return;
        }

        const nextGuesses = [...pastGuesses, currentGuess];
        setPastGuesses(nextGuesses);
        setCurrentGuess("");

        if (currentGuess === solutionWord) {
            setGameStatus("WON");
        } else if (nextGuesses.length === 6) {
            setGameStatus("LOST");
        }
    }

    function handleKey(key) {
        if (key === "Escape") {
            newGame();
            return;
        }

        if (gameStatus !== "IN_PROGRESS") {
            return;
        }

        if (/^[a-z]$/i.test(key)) {
            typeLetter(key.toUpperCase());
        } else if (key === "Backspace") {
            deleteLetter();
        } else if (key === "Enter") {
            submitGuess();
        }
    }
    useEffect(() => {
    function onKeyDown(event) {
        if (event.ctrlKey || event.metaKey || event.altKey) {
            return;
        }

        // stop Enter from also "clicking" whichever button has focus
        if (event.key === "Enter" && gameStatus === "IN_PROGRESS") {
            event.preventDefault();
        }

        handleKey(event.key);
    }

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
}, [gameStatus, currentGuess, pastGuesses, solutionWord]);
    return (
        <main className="game">
            <h1>Wordle</h1>

            <p className="status" aria-live="polite">{message}</p>

            <Board
                pastGuesses={pastGuesses}
                currentGuess={currentGuess}
                solutionWord={solutionWord}
            />

            <Keyboard statuses={keyStatuses} onKey={handleKey} />

            <div className="actions">
                <button type="button" className="button" onClick={newGame}>
                    New Game
                </button>
            </div>
            <GameOverDialog
              open={gameStatus !== "IN_PROGRESS"}
              gameStatus={gameStatus}
              solutionWord={solutionWord}
              onPlayAgain={newGame}
/>
        </main>
    );
}
