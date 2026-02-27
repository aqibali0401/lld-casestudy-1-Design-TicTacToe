import { BotDifficultyLevel } from '../enums';

/**
 * DTO for creating a new game.
 * 
 * Why DTO?
 * - Validates input from HTTP request
 * - Decouples API contract from internal models
 * - Single place to define what API accepts
 */
export class CreateGameDto {
  /**
   * Board size (N for NxN grid).
   * Default: 3
   */
  boardSize: number = 3;

  /**
   * Player 1 name.
   */
  player1Name: string;

  /**
   * Player 1 symbol (X, O, etc.)
   */
  player1Symbol: string;

  /**
   * Player 2 name.
   * If not provided and useBot is true, bot will be player 2.
   */
  player2Name: string;

  /**
   * Player 2 symbol.
   */
  player2Symbol: string;

  /**
   * Whether player 2 is a bot.
   */
  useBot: boolean = false;

  /**
   * Bot difficulty level (if useBot is true).
   */
  botDifficulty: BotDifficultyLevel = BotDifficultyLevel.EASY;
}