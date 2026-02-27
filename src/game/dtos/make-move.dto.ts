/**
 * DTO for making a move.
 */


export class MakeMoveDto {
  /**
   * Row position (0-indexed).
   */
  row: number;

  /**
   * Column position (0-indexed).
   */
  col: number;
}