const rows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export default function Keyboard({ statuses, onKey }) {
    return (
        <div className="keyboard">
            {rows.map((row) => (
                <div className="keyboard-row" key={row}>
                    {row.split('').map((letter) => (
                        <button
                            key={letter}
                            type="button"
                            className={statuses[letter] ? 'key key-' + statuses[letter] : 'key'}
                            onClick={() => onKey(letter)}
                        >
                            {letter}
                        </button>
                    ))}
                </div>
            ))}
            <div className="keyboard-row">
                <button
                    type="button"
                    className="key key-wide"
                    onClick={() => onKey('Backspace')}
                >
                    &#9003;
                </button>
                <button
                    type="button"
                    className="key key-wide"
                    onClick={() => onKey('Enter')}
                >
                    &crarr;
                </button>
            </div>
        </div>
    );
}
    