// Returns an array of 5 values: "correct", "present" or "absent"
export function evaluateGuess(guess, solution) {
    const result = Array(5).fill("absent");
    const remaining = solution.split("");

    // pass 1: greens
    for (let i = 0; i < 5; i++) {
        if (guess[i] === solution[i]) {
            result[i] = "correct";
            remaining[i] = null;
        }
    }

    // pass 2: yellows (each solution letter can only be used once)
    for (let i = 0; i < 5; i++) {
        if (result[i] !== "correct") {
            const index = remaining.indexOf(guess[i]);
            if (index !== -1) {
                result[i] = "present";
                remaining[index] = null;
            }
        }
    }

    return result;
}

// Best status for every letter used so far, for the on-screen keyboard
export function getKeyStatuses(pastGuesses, solution) {
    const statuses = {};

    pastGuesses.forEach((guess) => {
        const result = evaluateGuess(guess, solution);

        guess.split("").forEach((letter, i) => {
            const current = statuses[letter];

            if (current === "correct") {
                return;
            }
            if (current === "present" && result[i] === "absent") {
                return;
            }
            statuses[letter] = result[i];
        });
    });

    return statuses;
}
