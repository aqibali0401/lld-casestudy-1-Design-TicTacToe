import { Board } from './board.model';
import { Player } from './player.model';
import { Move } from './move.model';
import { GameState } from '../enums';

export class Game {
  public board: Board;
  public moves: Move[] = [];
  public gameState: GameState = GameState.IN_PROGRESS;
  public nextPlayerIndex: number = 0;
  public winner: Player | null = null;

  constructor(
    public readonly id: string,
    boardSize: number,
    public readonly players: Player[],
  ) {
    this.board = new Board(boardSize);
  }

  // Get current player
  getCurrentPlayer(): Player {
    return this.players[this.nextPlayerIndex];
  }

  // Switch to next player
  switchTurn(): void {
    this.nextPlayerIndex = (this.nextPlayerIndex + 1) % this.players.length;
  }

  // Record a move
  addMove(move: Move): void {
    this.moves.push(move);
  }

  // Undo last move
  undoLastMove(): Move | null {
    if (this.moves.length === 0) {
      return null;
    }

    const lastMove = this.moves.pop()!;
    const cell = this.board.getCell(lastMove.row, lastMove.col);
    cell.clear();

    // Switch back to previous player
    this.nextPlayerIndex =
      (this.nextPlayerIndex - 1 + this.players.length) % this.players.length;

    // Reset game state if game was ended
    if (this.gameState !== GameState.IN_PROGRESS) {
      this.gameState = GameState.IN_PROGRESS;
      this.winner = null;
    }

    return lastMove;
  }

  // End game with winner
  endGame(winner: Player): void {
    this.gameState = GameState.ENDED;
    this.winner = winner;
  }

  // End game as draw
  setDraw(): void {
    this.gameState = GameState.DRAW;
  }
}