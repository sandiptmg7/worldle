import { useEffect, useRef } from "react";

export default function GameOverDialog({ open, gameStatus, solutionWord, onPlayAgain }) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    return (
        <dialog className="dialog" ref={dialogRef}>
            {gameStatus === "WON" ? (
                <>
                    <h2>You win!</h2>
                    <p>Correct word:</p>
                </>
            ) : (
                <>
                    <h2>You lose!</h2>
                    <p>Correct word is:</p>
                </>
            )}
            <p className="answer">{solutionWord}</p>
            <button type="button" className="button" onClick={onPlayAgain}>
                Play again
            </button>
        </dialog>
    );
}