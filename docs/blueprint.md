# **App Name**: Dice Dots Duel

## Core Features:

- Grid Generation: Render a 5x5 grid of dots using SVG, creating a 4x4 play area for the Dots and Boxes game.
- Line Drawing: Implement clickable areas between dots for players to draw horizontal and vertical lines. Highlight drawn lines.
- Dice Mechanic: Randomly generate a dice roll (1-6) at the start of each player's turn to determine how many lines they can draw.
- Turn Indicator: Visually indicate the current player's turn, the result of the dice roll, and the number of moves remaining for that turn.
- Box Completion: Detect when a player completes the fourth side of a box and award the box to that player (no extra turn awarded).
- Score Tracking: Keep track of each player's score (number of boxes claimed) and display it.
- Game Over Alert: Detect when all boxes have been claimed, determine the winner, and display an alert with the game results.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to represent strategy and intellect.
- Background color: Very light blue (#E8EAF6), a desaturated variant of the primary color, for a clean and unobtrusive backdrop.
- Accent color: Vibrant purple (#9C27B0), analogous to blue, for interactive elements and highlights.
- Font: 'Inter', a grotesque-style sans-serif, suitable for both headlines and body text.
- Use simple, geometric icons to represent dice values and player turns.
- Keep the layout clean and focused on the SVG grid, with player information displayed prominently but unobtrusively.
- Use subtle animations for dice rolls and line drawing to provide visual feedback.