import { WinningStrategy } from './winning-strategy.interface';
import { Board, Move } from '../models';

/**
 * Checks if player has filled an entire column.
 */
export class ColWinningStrategy implements WinningStrategy {
  checkWin(board: Board, move: Move): boolean {
    const col = move.col;
    const symbol = move.player.symbol;

    for (let row = 0; row < board.size; row++) {
      if (board.getCell(row, col).symbol !== symbol) {
        return false;
      }
    }

    return true;
  }
}