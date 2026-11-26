export const WORDS = [
    "APPLE", "BRAIN", "CHAIR", "DREAM", "EARTH", "FLAME", "GRAPE", "HEART",
    "IMAGE", "JUICE", "KNIFE", "LEMON", "MUSIC", "NIGHT", "OCEAN", "PLANT",
    "QUEEN", "RIVER", "STONE", "TIGER", "UNITY", "VOICE", "WATER", "YOUTH",
    "ZEBRA", "BREAD", "CLOUD", "DANCE", "EAGLE", "FRESH", "GHOST", "HOUSE",
    "LIGHT", "MONEY", "NOBLE", "PIANO", "ROBOT", "SMILE", "TRAIN", "WORLD"
];

export function pickWord() {
    return WORDS[Math.floor(Math.random() * WORDS.length)];
}
