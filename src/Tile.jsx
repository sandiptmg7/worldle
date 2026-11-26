export default function Tile({ letter, status }) {
    let className = "tile";
    if (status) {
        className += " tile-" + status;
    } else if (letter) {
        className += " tile-filled";
    }

    return <div className={className}>{letter}</div>;
}
