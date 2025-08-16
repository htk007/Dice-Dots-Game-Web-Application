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
  enterNames: string;
  player1Name: string;
  player2Name: string;
  player1Default: string;
  player2Default: string;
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
    enterNames: "Enter Player Names",
    player1Name: "Player 1 Name",
    player2Name: "Player 2 Name",
    player1Default: "Player 1",
    player2Default: "Player 2",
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
    enterNames: "Oyuncu İsimlerini Girin",
    player1Name: "1. Oyuncu Adı",
    player2Name: "2. Oyuncu Adı",
    player1Default: "Oyuncu 1",
    player2Default: "Oyuncu 2",
  },
};
