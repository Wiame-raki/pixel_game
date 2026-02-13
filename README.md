# The Great Retrieval

A retro-style 2D platformer built with **Phaser 3**, **TypeScript**, and **Vite**.

## Story
Save the Princess from the clutches of the Ghost Boss! Navigate through 3 unique milestones:
1. **The Grand Museum**
2. **The Whispering Forest**
3. **The Neon Zootopia**

## Controls
- **Move**: Arrow Keys or `A`/`D`
- **Jump**: `Space` or `Z`
- **Climb**: `Up Arrow` or `W` (while on a ladder)
- **Menu/Restart**: Navigate via the on-screen buttons

## Technical Architecture
- **State Management**: Scene-based flow (Boot -> Menu -> Play -> Victory/GameOver)
- **Physics**: Arcade Physics with weighted gravity and custom collision callbacks for ladders.
- **Entities**: Procedural asset generation for sprites and environments.
- **Level Design**: Data-driven milestones defined in `LevelData.ts`.

## Dev Setup
```bash
npm install
npm run dev
```
Open `http://localhost:5175` to play.
