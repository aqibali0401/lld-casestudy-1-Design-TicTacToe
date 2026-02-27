
## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```


# 🎯 TicTacToe - Low Level Design (LLD) Class Diagram

> **Purpose**: This document contains the complete class diagram for TicTacToe game following Object-Oriented Design principles. Use this as your reference while implementing.

---

## 📋 Table of Contents

1. [High-Level Overview](#high-level-overview)
2. [Core Classes](#core-classes)
3. [Enumerations](#enumerations)
4. [Design Patterns Used](#design-patterns-used)
5. [Class Relationships](#class-relationships)
6. [Complete UML Diagram](#complete-uml-diagram)

---

## 🏗️ High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                      TICTACTOE GAME                         │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────┐    ┌─────────┐    ┌─────────┐               │
│   │  Game   │───▶│  Board  │───▶│  Cell   │               │
│   └─────────┘    └─────────┘    └─────────┘               │
│        │                                                    │
│        │         ┌─────────┐                               │
│        └────────▶│ Player  │                               │
│                  └─────────┘                               │
│                       │                                     │
│                       ▼                                     │
│                  ┌─────────┐                               │
│                  │   Bot   │                               │
│                  └─────────┘                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Core Classes

### 1️⃣ Game (Main Orchestrator)

The `Game` class is the **central controller** that manages the entire game flow.

```
┌──────────────────────────────────────────────────────────┐
│                         GAME                             │
├──────────────────────────────────────────────────────────┤
│ - id: string                                             │
│ - board: Board                                           │
│ - players: Player[]                                      │
│ - moves: Move[]                                          │
│ - gameState: GameState                                   │
│ - nextPlayerIndex: number                                │
│ - winner: Player | null                                  │
├──────────────────────────────────────────────────────────┤
│ + makeMove(row: number, col: number): MoveResult         │
│ + checkWinner(move: Move): Player | null                 │
│ + switchTurn(): void                                     │
│ + undo(): Move | null                                    │
│ + getCurrentPlayer(): Player                             │
│ + getGameState(): GameState                              │
└──────────────────────────────────────────────────────────┘
```

**Responsibilities:**
- Orchestrate game flow
- Validate moves
- Track game state
- Determine winner
- Manage turn switching

---

### 2️⃣ Board (Game Surface)

The `Board` class represents the NxN grid where the game is played.

```
┌──────────────────────────────────────────────────────────┐
│                         BOARD                            │
├──────────────────────────────────────────────────────────┤
│ - size: number                                           │
│ - grid: Cell[][]                                         │
├──────────────────────────────────────────────────────────┤
│ + initializeBoard(): void                                │
│ + getCell(row: number, col: number): Cell                │
│ + setCell(row: number, col: number, symbol: string): void│
│ + isFull(): boolean                                      │
│ + isValidPosition(row: number, col: number): boolean     │
│ + printBoard(): void                                     │
└──────────────────────────────────────────────────────────┘
```

**Responsibilities:**
- Manage the grid of cells
- Provide cell access
- Check board state (full/empty)
- Validate positions

---

### 3️⃣ Cell (Individual Square)

The `Cell` class represents each individual square on the board.

```
┌──────────────────────────────────────────────────────────┐
│                         CELL                             │
├──────────────────────────────────────────────────────────┤
│ - row: number                                            │
│ - col: number                                            │
│ - symbol: string | null                                  │
│ - cellState: CellState                                   │
├──────────────────────────────────────────────────────────┤
│ + isEmpty(): boolean                                     │
│ + setSymbol(symbol: string): void                        │
│ + clear(): void                                          │
│ + getSymbol(): string | null                             │
└──────────────────────────────────────────────────────────┘
```

**Responsibilities:**
- Store position (row, col)
- Store symbol (X, O, or null)
- Track cell state (empty/filled)

---

### 4️⃣ Player (Game Participant)

The `Player` class represents a human player in the game.

```
┌──────────────────────────────────────────────────────────┐
│                        PLAYER                            │
├──────────────────────────────────────────────────────────┤
│ - id: string                                             │
│ - name: string                                           │
│ - symbol: string                                         │
│ - playerType: PlayerType                                 │
├──────────────────────────────────────────────────────────┤
│ + getId(): string                                        │
│ + getName(): string                                      │
│ + getSymbol(): string                                    │
│ + getPlayerType(): PlayerType                            │
└──────────────────────────────────────────────────────────┘
```

**Responsibilities:**
- Store player identity
- Store assigned symbol
- Differentiate between human and bot

---

### 5️⃣ Bot (AI Player - Extends Player)

The `Bot` class extends `Player` and adds AI capabilities.

```
┌──────────────────────────────────────────────────────────┐
│                     BOT extends PLAYER                   │
├──────────────────────────────────────────────────────────┤
│ - difficultyLevel: BotDifficultyLevel                    │
│ - strategy: BotPlayingStrategy                           │
├──────────────────────────────────────────────────────────┤
│ + makeBotMove(board: Board): Move                        │
│ + setStrategy(strategy: BotPlayingStrategy): void        │
│ + getDifficultyLevel(): BotDifficultyLevel               │
└──────────────────────────────────────────────────────────┘
```

**Responsibilities:**
- Inherit player properties
- Execute AI moves based on strategy
- Support different difficulty levels

---

### 6️⃣ Move (Action Record)

The `Move` class records each move made in the game.

```
┌──────────────────────────────────────────────────────────┐
│                         MOVE                             │
├──────────────────────────────────────────────────────────┤
│ - player: Player                                         │
│ - row: number                                            │
│ - col: number                                            │
│ - timestamp: Date                                        │
├──────────────────────────────────────────────────────────┤
│ + getPlayer(): Player                                    │
│ + getRow(): number                                       │
│ + getCol(): number                                       │
│ + getTimestamp(): Date                                   │
└──────────────────────────────────────────────────────────┘
```

**Responsibilities:**
- Record who made the move
- Record position of the move
- Support undo functionality
- Track move history

---

## 📊 Enumerations

### GameState
```typescript
enum GameState {
  IN_PROGRESS = 'IN_PROGRESS',  // Game is ongoing
  ENDED = 'ENDED',              // Game has a winner
  DRAW = 'DRAW'                 // Game ended in a draw
}
```

### PlayerType
```typescript
enum PlayerType {
  HUMAN = 'HUMAN',  // Human player
  BOT = 'BOT'       // Computer player
}
```

### CellState
```typescript
enum CellState {
  EMPTY = 'EMPTY',    // Cell is available
  FILLED = 'FILLED'   // Cell is occupied
}
```

### BotDifficultyLevel
```typescript
enum BotDifficultyLevel {
  EASY = 'EASY',      // Random moves
  MEDIUM = 'MEDIUM',  // Some strategy
  HARD = 'HARD'       // Optimal play (Minimax)
}
```

---

## 🎨 Design Patterns Used

### 1. Builder Pattern (Game Creation)

**Why?** Game creation involves multiple optional configurations (board size, number of players, bot difficulty).

```
┌─────────────────────────────────────────────────────────┐
│                    GAME BUILDER                         │
├─────────────────────────────────────────────────────────┤
│ - boardSize: number                                     │
│ - players: Player[]                                     │
├─────────────────────────────────────────────────────────┤
│ + setBoardSize(size: number): GameBuilder               │
│ + addPlayer(player: Player): GameBuilder                │
│ + addBot(difficulty: BotDifficultyLevel): GameBuilder   │
│ + build(): Game                                         │
└─────────────────────────────────────────────────────────┘
```

### 2. Factory Pattern (Player Creation)

**Why?** Create different types of players (Human/Bot) without exposing creation logic.

```
┌─────────────────────────────────────────────────────────┐
│                   PLAYER FACTORY                        │
├─────────────────────────────────────────────────────────┤
│ + createHumanPlayer(name, symbol): Player               │
│ + createBotPlayer(difficulty, symbol): Bot              │
└─────────────────────────────────────────────────────────┘
```

### 3. Strategy Pattern (Winning Strategy)

**Why?** Different algorithms to check winning conditions (rows, columns, diagonals).

```
┌─────────────────────────────────────────────────────────┐
│              <<interface>>                              │
│             WINNING STRATEGY                            │
├─────────────────────────────────────────────────────────┤
│ + checkWin(board, move): boolean                        │
└─────────────────────────────────────────────────────────┘
           ▲           ▲           ▲
           │           │           │
    ┌──────┴──┐  ┌─────┴───┐  ┌───┴────────┐
    │RowWin   │  │ ColWin  │  │DiagonalWin │
    │Strategy │  │Strategy │  │ Strategy   │
    └─────────┘  └─────────┘  └────────────┘
```

### 4. Strategy Pattern (Bot Playing Strategy)

**Why?** Different AI algorithms for different difficulty levels.

```
┌─────────────────────────────────────────────────────────┐
│              <<interface>>                              │
│           BOT PLAYING STRATEGY                          │
├─────────────────────────────────────────────────────────┤
│ + makeMove(board: Board): Move                          │
└─────────────────────────────────────────────────────────┘
           ▲           ▲           ▲
           │           │           │
    ┌──────┴──┐  ┌─────┴───┐  ┌───┴────────┐
    │ Random  │  │ Blocking│  │  Minimax   │
    │Strategy │  │Strategy │  │ Strategy   │
    └─────────┘  └─────────┘  └────────────┘
```

---

## 🔗 Class Relationships

```
┌─────────────────────────────────────────────────────────────────────┐
│                      CLASS RELATIONSHIPS                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  Game ◆────────────────────▶ Board (Composition - 1:1)              │
│    │                            │                                   │
│    │                            │                                   │
│    │                            ◆                                   │
│    │                            │                                   │
│    │                            ▼                                   │
│    │                         Cell[][] (Composition - 1:N)           │
│    │                                                                │
│    ◆────────────────────────▶ Player[] (Aggregation - 1:N)          │
│    │                            ▲                                   │
│    │                            │                                   │
│    │                            │ (Inheritance)                     │
│    │                            │                                   │
│    │                          Bot                                   │
│    │                            │                                   │
│    │                            ◆                                   │
│    │                            │                                   │
│    │                            ▼                                   │
│    │                     BotPlayingStrategy (Strategy)              │
│    │                                                                │
│    ◆────────────────────────▶ Move[] (Composition - 1:N)            │
│    │                                                                │
│    ◆────────────────────────▶ WinningStrategy[] (Strategy - 1:N)    │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘

Legend:
  ◆────▶  Composition (Strong ownership - dies with parent)
  ○────▶  Aggregation (Weak ownership - can exist independently)
  ──────▶ Association
  ───|▶   Inheritance
```

---

## 📐 Complete UML Diagram

```
┌───────────────────────────────────────────────────────────────────────────────────────────┐
│                                    TICTACTOE UML DIAGRAM                                  │
└───────────────────────────────────────────────────────────────────────────────────────────┘

                                    ┌─────────────────────┐
                                    │    <<enum>>         │
                                    │    GameState        │
                                    ├─────────────────────┤
                                    │ IN_PROGRESS         │
                                    │ ENDED               │
                                    │ DRAW                │
                                    └─────────────────────┘
                                              ▲
                                              │ uses
                                              │
┌─────────────────────────────────────────────┴───────────────────────────────────────────┐
│                                                                                         │
│  ┌─────────────────────────┐         ┌─────────────────────────┐                       │
│  │        Game             │         │    <<interface>>        │                       │
│  ├─────────────────────────┤         │   WinningStrategy       │                       │
│  │ - id: string            │◆───────▶├─────────────────────────┤                       │
│  │ - board: Board          │ 1    *  │ + checkWin(board, move) │                       │
│  │ - players: Player[]     │         └─────────────────────────┘                       │
│  │ - moves: Move[]         │                    ▲                                      │
│  │ - gameState: GameState  │                    │                                      │
│  │ - nextPlayerIndex: int  │         ┌──────────┼──────────┐                           │
│  │ - winner: Player|null   │         │          │          │                           │
│  ├─────────────────────────┤    ┌────┴────┐ ┌───┴───┐ ┌────┴────┐                      │
│  │ + makeMove()            │    │RowWin   │ │ColWin │ │Diagonal │                      │
│  │ + checkWinner()         │    │Strategy │ │Strategy│ │WinStrat │                     │
│  │ + switchTurn()          │    └─────────┘ └───────┘ └─────────┘                      │
│  │ + undo()                │                                                           │
│  └────────┬────────────────┘                                                           │
│           │                                                                            │
│     ◆─────┼─────────────────────────────────────────┐                                  │
│     │     │                                         │                                  │
│     │     ◆                                         │                                  │
│     ▼     ▼                                         ▼                                  │
│  ┌─────────────────────┐  ┌─────────────────────┐  ┌─────────────────────┐             │
│  │      Board          │  │      Player         │  │       Move          │             │
│  ├─────────────────────┤  ├─────────────────────┤  ├─────────────────────┤             │
│  │ - size: number      │  │ - id: string        │  │ - player: Player    │             │
│  │ - grid: Cell[][]    │  │ - name: string      │  │ - row: number       │             │
│  ├─────────────────────┤  │ - symbol: string    │  │ - col: number       │             │
│  │ + initializeBoard() │  │ - type: PlayerType  │  │ - timestamp: Date   │             │
│  │ + getCell()         │  ├─────────────────────┤  └─────────────────────┘             │
│  │ + isFull()          │  │ + getId()           │                                      │
│  └──────────┬──────────┘  │ + getName()         │                                      │
│             │             │ + getSymbol()       │                                      │
│             ◆             └──────────┬──────────┘                                      │
│             │                        │                                                 │
│             ▼                        │ extends                                         │
│  ┌─────────────────────┐            │                                                 │
│  │       Cell          │            ▼                                                 │
│  ├─────────────────────┤  ┌─────────────────────┐      ┌─────────────────────┐        │
│  │ - row: number       │  │        Bot          │◆────▶│  <<interface>>      │        │
│  │ - col: number       │  ├─────────────────────┤      │ BotPlayingStrategy  │        │
│  │ - symbol: string    │  │ - difficulty: Level │      ├─────────────────────┤        │
│  │ - state: CellState  │  │ - strategy: BotStrat│      │ + makeMove(board)   │        │
│  ├─────────────────────┤  ├─────────────────────┤      └─────────────────────┘        │
│  │ + isEmpty()         │  │ + makeBotMove()     │                 ▲                   │
│  │ + setSymbol()       │  │ + setStrategy()     │      ┌──────────┼──────────┐        │
│  └─────────────────────┘  └─────────────────────┘      │          │          │        │
│                                                   ┌────┴────┐ ┌───┴───┐ ┌────┴────┐   │
│                                                   │ Random  │ │Block  │ │Minimax  │   │
│                                                   │Strategy │ │Strategy││Strategy │   │
│                                                   └─────────┘ └───────┘ └─────────┘   │
│                                                                                        │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🧮 Winner Checking - Optimized Logic

### Traditional Approach (O(N) per move)
Check all N cells in row, column, and diagonals after each move.

### Optimized Approach (O(1) per move)
Use HashMaps to track counts:

```typescript
// Data Structures for O(1) Winner Check
rowCount: Map<string, number[]>      // rowCount[symbol][row] = count
colCount: Map<string, number[]>      // colCount[symbol][col] = count
leftDiagonalCount: Map<string, number>   // leftDiagonal[symbol] = count
rightDiagonalCount: Map<string, number>  // rightDiagonal[symbol] = count
```

### Logic:
```
After each move at (row, col) by player with symbol:

1. rowCount[symbol][row]++
2. colCount[symbol][col]++
3. if (row == col) leftDiagonalCount[symbol]++
4. if (row + col == N - 1) rightDiagonalCount[symbol]++

CHECK WIN:
- if rowCount[symbol][row] == N → WIN
- if colCount[symbol][col] == N → WIN
- if leftDiagonalCount[symbol] == N → WIN
- if rightDiagonalCount[symbol] == N → WIN
```

---

## 📝 Quick Reference Card

| Class | Primary Responsibility |
|-------|----------------------|
| Game | Orchestrates game flow, manages state |
| Board | Manages the grid of cells |
| Cell | Represents individual square |
| Player | Human player identity |
| Bot | AI player with strategy |
| Move | Records move history |

| Pattern | Where Used | Why |
|---------|-----------|-----|
| Builder | Game creation | Multiple optional configs |
| Factory | Player creation | Different player types |
| Strategy | Winning check | Multiple win conditions |
| Strategy | Bot AI | Different algorithms |

---
