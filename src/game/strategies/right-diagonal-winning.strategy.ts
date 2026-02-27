import { WinningStrategy } from './winning-strategy.interface';
import { Board, Move } from '../models';

/**
 * Checks if player has filled the right diagonal (top-right to bottom-left).
 * Only applicable if the move is on the right diagonal (row + col === size - 1).
 */
export class RightDiagonalWinningStrategy implements WinningStrategy {
  checkWin(board: Board, move: Move): boolean {
    // Only check if move is on right diagonal
    if (move.row + move.col !== board.size - 1) {
      return false;
    }

    const symbol = move.player.symbol;

    for (let i = 0; i < board.size; i++) {
      if (board.getCell(i, board.size - 1 - i).symbol !== symbol) {
        return false;
      }
    }

    return true;
  }
}