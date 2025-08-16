"use client";

import { useState, useEffect, useCallback, useMemo, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Dice1, Dice2, Dice3, Dice4, Dice5, Dice6 } from '@/components/icons/DiceIcons';
import { Award, Users } from 'lucide-react';
import { LanguageContext } from '@/context/LanguageContext';
import { translations } from '@/lib/i18n';
import Confetti from '@/components/game/Confetti';

// Game constants
const GRID_SIZE = 4; // 4x4 boxes
const TOTAL_BOXES = GRID_SIZE * GRID_SIZE;
const BOX_SIZE = 60;
const DOT_RADIUS = 6;
const LINE_WIDTH = 6;
const SVG_PADDING = 20;
const SVG_WIDTH = GRID_SIZE * BOX_SIZE + 2 * SVG_PADDING;
const SVG_HEIGHT = GRID_SIZE * BOX_SIZE + 2 * SVG_PADDING;

const DiceComponents = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];

type GameState = 'setup' | 'rolling' | 'playing' | 'gameOver';

// Helper function to create initial state
const createInitialLines = () => ({
  horizontal: Array(GRID_SIZE + 1).fill(null).map(() => Array(GRID_SIZE).fill(false)),
  vertical: Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE + 1).fill(false)),
});

const createInitialBoxes = () => Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));

export default function DiceDotsDuelGame() {
  const { language } = useContext(LanguageContext);
  const t = translations[language];

  const [lines, setLines] = useState(createInitialLines);
  const [boxes, setBoxes] = useState(createInitialBoxes);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [scores, setScores] = useState({ 1: 0, 2: 0 });
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [movesLeft, setMovesLeft] = useState(0);
  const [gameState, setGameState] = useState<GameState>('setup');
  const [winner, setWinner] = useState<number | 'draw' | null>(null);
  const [playerNames, setPlayerNames] = useState({ 1: t.player1Default, 2: t.player2Default });
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setPlayerNames({ 1: t.player1Default, 2: t.player2Default });
  }, [t]);

  const totalScore = useMemo(() => scores[1] + scores[2], [scores]);

  useEffect(() => {
    if (totalScore === TOTAL_BOXES) {
      setGameState('gameOver');
      setShowConfetti(true);
      if (scores[1] > scores[2]) {
        setWinner(1);
      } else if (scores[2] > scores[1]) {
        setWinner(2);
      } else {
        setWinner('draw');
      }
    } else if (movesLeft === 0 && gameState === 'playing') {
      setCurrentPlayer(prev => (prev === 1 ? 2 : 1));
      setGameState('rolling');
      setDiceValue(null);
    }
  }, [movesLeft, gameState, scores, totalScore]);
  
  const handleRollDice = () => {
    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(roll);
    setMovesLeft(roll);
    setGameState('playing');
  };
  
  const checkForNewBoxes = useCallback((newLines: typeof lines) => {
    let newBoxesCompleted = 0;
    const newBoxes = [...boxes.map(row => [...row])];

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (newBoxes[r][c] === 0) { // If box is not yet claimed
          const top = newLines.horizontal[r][c];
          const bottom = newLines.horizontal[r + 1][c];
          const left = newLines.vertical[r][c];
          const right = newLines.vertical[r][c + 1];

          if (top && bottom && left && right) {
            newBoxes[r][c] = currentPlayer;
            newBoxesCompleted++;
          }
        }
      }
    }

    if (newBoxesCompleted > 0) {
      setBoxes(newBoxes);
      setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + newBoxesCompleted }));
    }
  }, [boxes, currentPlayer]);

  const handleLineClick = (orientation: 'horizontal' | 'vertical', r: number, c: number) => {
    if (gameState !== 'playing' || movesLeft <= 0 || lines[orientation][r][c]) return;

    const newLines = {
      horizontal: [...lines.horizontal.map(row => [...row])],
      vertical: [...lines.vertical.map(row => [...row])]
    };
    newLines[orientation][r][c] = true;
    setLines(newLines);

    checkForNewBoxes(newLines);
    setMovesLeft(prev => prev - 1);
  };

  const resetGame = () => {
    setLines(createInitialLines());
    setBoxes(createInitialBoxes());
    setCurrentPlayer(1);
    setScores({ 1: 0, 2: 0 });
    setDiceValue(null);
    setMovesLeft(0);
    setGameState('setup');
    setWinner(null);
    setShowConfetti(false);
    setPlayerNames({ 1: t.player1Default, 2: t.player2Default });
  };

  const handleNameChange = (player: 1 | 2, name: string) => {
    setPlayerNames(prev => ({ ...prev, [player]: name }));
  };

  const startGame = () => {
    if (playerNames[1].trim() && playerNames[2].trim()) {
      setGameState('rolling');
    }
  };
  
  const PlayerCard = ({ player, name, score }: { player: number; name: string; score: number }) => (
    <Card className={`w-48 text-center transition-all duration-300 ${currentPlayer === player && gameState !== 'gameOver' ? 'border-primary ring-2 ring-primary shadow-lg' : 'border-border'}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-center gap-2">
          <Users size={20} className={player === 1 ? 'text-primary' : 'text-accent'} />
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold">{score}</p>
        <p className="text-sm text-muted-foreground">{t.boxes}</p>
      </CardContent>
    </Card>
  );

  const DiceDisplay = () => {
    if (!diceValue) return null;
    const DiceComponent = DiceComponents[diceValue - 1];
    return (
      <motion.div
        key={diceValue}
        initial={{ scale: 0.5, opacity: 0, rotate: -180 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <DiceComponent className="w-16 h-16" />
      </motion.div>
    );
  }
  
  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-5xl">
      {showConfetti && <Confetti />}
      <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight font-headline">{t.title}</h1>
      <div className="flex flex-col md:flex-row items-center justify-around w-full gap-8">
        <PlayerCard player={1} name={playerNames[1]} score={scores[1]} />

        <div className="flex flex-col items-center gap-4 order-first md:order-none">
          <div className="h-48 w-64 flex flex-col items-center justify-center bg-card rounded-lg p-4 shadow-inner">
            <AnimatePresence mode="wait">
              {gameState === 'setup' && (
                <motion.div key="setup" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="flex flex-col gap-3 items-center w-full">
                  <h3 className="text-lg font-semibold">{t.enterNames}</h3>
                  <Input 
                    placeholder={t.player1Name} 
                    value={playerNames[1]}
                    onChange={(e) => handleNameChange(1, e.target.value)}
                  />
                   <Input 
                    placeholder={t.player2Name} 
                    value={playerNames[2]}
                    onChange={(e) => handleNameChange(2, e.target.value)}
                  />
                  <Button onClick={startGame}>{t.startGame}</Button>
                </motion.div>
              )}
              {gameState === 'rolling' && (
                 <motion.div key="roll" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
                   <Button onClick={handleRollDice}>{playerNames[currentPlayer]}, {t.rollDice}</Button>
                 </motion.div>
              )}
              {gameState === 'playing' && diceValue && (
                <motion.div key="playing" className="text-center" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
                  <DiceDisplay />
                  <p className="font-semibold mt-2">{movesLeft} {t.movesLeft}</p>
                </motion.div>
              )}
              {gameState === 'gameOver' && (
                <motion.div key="gameover" className="text-center" initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}}>
                    <Award className="w-16 h-16 mx-auto text-primary" />
                    <p className="font-semibold mt-2">{t.gameOver}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <svg width={SVG_WIDTH} height={SVG_HEIGHT} viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}>
            {/* Claimed Boxes */}
            <g>
              {boxes.map((row, r) =>
                row.map((player, c) => {
                  if (player === 0) return null;
                  return (
                    <motion.rect
                      key={`box-${r}-${c}`}
                      x={c * BOX_SIZE + SVG_PADDING}
                      y={r * BOX_SIZE + SVG_PADDING}
                      width={BOX_SIZE}
                      height={BOX_SIZE}
                      className={player === 1 ? 'fill-primary' : 'fill-accent'}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.3 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  );
                })
              )}
            </g>

            {/* Drawn Lines */}
            <g>
              {lines.horizontal.map((row, r) =>
                row.map((drawn, c) =>
                  drawn ? (
                    <line
                      key={`h-line-${r}-${c}`}
                      x1={c * BOX_SIZE + SVG_PADDING}
                      y1={r * BOX_SIZE + SVG_PADDING}
                      x2={(c + 1) * BOX_SIZE + SVG_PADDING}
                      y2={r * BOX_SIZE + SVG_PADDING}
                      strokeWidth={LINE_WIDTH}
                      className="stroke-foreground/50 rounded-full"
                      strokeLinecap="round"
                    />
                  ) : null
                )
              )}
              {lines.vertical.map((row, r) =>
                row.map((drawn, c) =>
                  drawn ? (
                    <line
                      key={`v-line-${r}-${c}`}
                      x1={c * BOX_SIZE + SVG_PADDING}
                      y1={r * BOX_SIZE + SVG_PADDING}
                      x2={c * BOX_SIZE + SVG_PADDING}
                      y2={(r + 1) * BOX_SIZE + SVG_PADDING}
                      strokeWidth={LINE_WIDTH}
                      className="stroke-foreground/50 rounded-full"
                      strokeLinecap="round"
                    />
                  ) : null
                )
              )}
            </g>
            
            {/* Clickable Line Areas */}
            <g>
              {gameState === 'playing' && Array(GRID_SIZE + 1).fill(0).map((_, r) => (
                Array(GRID_SIZE).fill(0).map((_, c) => (
                  !lines.horizontal[r][c] &&
                  <rect
                    key={`h-clickable-${r}-${c}`}
                    x={c * BOX_SIZE + SVG_PADDING}
                    y={r * BOX_SIZE + SVG_PADDING - LINE_WIDTH}
                    width={BOX_SIZE}
                    height={LINE_WIDTH * 2}
                    className="fill-transparent cursor-pointer hover:fill-accent/20"
                    onClick={() => handleLineClick('horizontal', r, c)}
                  />
                ))
              ))}
              {gameState === 'playing' && Array(GRID_SIZE).fill(0).map((_, r) => (
                 Array(GRID_SIZE + 1).fill(0).map((_, c) => (
                  !lines.vertical[r][c] &&
                  <rect
                    key={`v-clickable-${r}-${c}`}
                    x={c * BOX_SIZE + SVG_PADDING - LINE_WIDTH}
                    y={r * BOX_SIZE + SVG_PADDING}
                    width={LINE_WIDTH * 2}
                    height={BOX_SIZE}
                    className="fill-transparent cursor-pointer hover:fill-accent/20"
                    onClick={() => handleLineClick('vertical', r, c)}
                  />
                 ))
              ))}
            </g>

            {/* Dots */}
            <g>
              {Array(GRID_SIZE + 1).fill(0).map((_, r) =>
                Array(GRID_SIZE + 1).fill(0).map((_, c) => (
                  <circle
                    key={`dot-${r}-${c}`}
                    cx={c * BOX_SIZE + SVG_PADDING}
                    cy={r * BOX_SIZE + SVG_PADDING}
                    r={DOT_RADIUS}
                    className="fill-primary"
                  />
                ))
              )}
            </g>
          </svg>
        </div>
        
        <PlayerCard player={2} name={playerNames[2]} score={scores[2]} />
      </div>

      <AlertDialog open={gameState === 'gameOver'} onOpenChange={(open) => !open && resetGame()}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-center text-2xl">{t.gameOver}</AlertDialogTitle>
            <AlertDialogDescription className="text-center">
              {winner === 'draw'
                ? t.draw
                : `${playerNames[winner!]} ${t.wins}!`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-around items-center p-4">
            <div className="text-center">
                <p className="font-bold text-lg text-primary">{playerNames[1]}</p>
                <p className="text-3xl font-bold">{scores[1]}</p>
            </div>
            <div className="text-center">
                <p className="font-bold text-lg text-accent">{playerNames[2]}</p>
                <p className="text-3xl font-bold">{scores[2]}</p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={resetGame} className="w-full">{t.playAgain}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
