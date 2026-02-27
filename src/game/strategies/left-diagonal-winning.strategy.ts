import { WinningStrategy } from './winning-strategy.interface';
import { Board, Move } from '../models';

/**
 * Checks if player has filled the left diagonal (top-left to bottom-right).
 * Only applicable if the move is on the left diagonal (row === col).
 */
export class LeftDiagonalWinningStrategy implements WinningStrategy {
  checkWin(board: Board, move: Move): boolean {
    // Only check if move is on left diagonal
    if (move.row !== move.col) {
      return false;
    }

    const symbol = move.player.symbol;

    for (let i = 0; i < board.size; i++) {
      if (board.getCell(i, i).symbol !== symbol) {
        return false;
      }
    }

    return true;
  }
}