import { Board } from '../models';
import { Move } from '../models';

/**
 * Interface for winning condition strategies.
 * 
 * Following OCP: Add new winning conditions by creating
 * new classes, not modifying existing code.
 */
export interface WinningStrategy {
  /**
   * Check if the given move results in a win.
   * @param board - Current game board
   * @param move - The move to check
   * @returns true if this move wins the game
   */
  checkWin(board: Board, move: Move): boolean;
}