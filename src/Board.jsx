import Tile from "./Tile";
import { evaluateGuess } from "./evaluate.js";

const rows = [0, 1, 2, 3, 4, 5];
const cols = [0, 1, 2, 3, 4];

export default function Board({ pastGuesses, currentGuess, solutionWord }) {
    return (
        <div className="board">
            {rows.map((row) => {
                let letters = "";
                let statuses = [];

                if (row < pastGuesses.length) {
                    letters = pastGuesses[row];
                    statuses = evaluateGuess(letters, solutionWord);
                } else if (row === pastGuesses.length) {
                    letters = currentGuess;
                }

                return (
                    <div className="board-row" key={row}>
                        {cols.map((col) => (
                            <Tile
                                key={col}
                                letter={letters[col]}
                                status={statuses[col]}
                            />
                        ))}
                    </div>
                );
            })}
        </div>
    );
}
