import { WinningStrategy } from './winning-strategy.interface';
import { Board, Move } from '../models';

/**
 * Checks if player has filled an entire row.
 */
export class RowWinningStrategy implements WinningStrategy {
  checkWin(board: Board, move: Move): boolean {
    const row = move.row;
    const symbol = move.player.symbol;

    for (let col = 0; col < board.size; col++) {
      if (board.getCell(row, col).symbol !== symbol) {
        return false;
      }
    }

    return true;
  }
}