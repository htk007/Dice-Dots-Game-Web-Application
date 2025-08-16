type Translation = {
  title: string;
  player: string;
  boxes: string;
  startGame: string;
  rollDice: string;
  movesLeft: string;
  gameOver: string;
  draw: string;
  wins: string;
  playAgain: string;
};

type Translations = {
  en: Translation;
  tr: Translation;
};

export const translations: Translations = {
  en: {
    title: "Dice Dots Duel",
    player: "Player",
    boxes: "Boxes",
    startGame: "Start Game",
    rollDice: "Roll Dice!",
    movesLeft: "moves left",
    gameOver: "Game Over!",
    draw: "It's a draw!",
    wins: "wins!",
    playAgain: "Play Again",
  },
  tr: {
    title: "Zar Nokta Düellosu",
    player: "Oyuncu",
    boxes: "Kutular",
    startGame: "Oyuna Başla",
    rollDice: "Zar At!",
    movesLeft: "hamle kaldı",
    gameOver: "Oyun Bitti!",
    draw: "Berabere!",
    wins: "kazandı!",
    playAgain: "Tekrar Oyna",
  },
};
