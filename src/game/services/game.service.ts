import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { GameRepository } from '../repositories/game.repository';
import { Game, Player, Move, Board } from '../models';
import { GameState, PlayerType } from '../enums';
import { CreateGameDto, MakeMoveDto } from '../dtos';
import {
  WinningStrategy,
  RowWinningStrategy,
  ColWinningStrategy,
  LeftDiagonalWinningStrategy,
  RightDiagonalWinningStrategy,
} from '../strategies';

/**
 * Game Service - Core Business Logic
 * 
 * Responsibilities:
 * - Create games
 * - Process moves
 * - Check win conditions
 * - Manage game state
 * 
 * Following SRP: Only business logic, no HTTP or data storage concerns.
 */
@Injectable()
export class GameService {
  // Winning strategies (Strategy Pattern)
  private winningStrategies: WinningStrategy[] = [
    new RowWinningStrategy(),
    new ColWinningStrategy(),
    new LeftDiagonalWinningStrategy(),
    new RightDiagonalWinningStrategy(),
  ];

  constructor(private readonly gameRepository: GameRepository) {}

  /**
   * Create a new game.
   */
  createGame(dto: CreateGameDto): Game {
    // Create players
    const player1 = new Player(
      randomUUID(),
      dto.player1Name,
      dto.player1Symbol,
      PlayerType.HUMAN,
    );

    const player2 = dto.useBot
      ? new Player(randomUUID(), 'Bot', dto.player2Symbol, PlayerType.BOT)
      : new Player(randomUUID(), dto.player2Name || 'Player 2', dto.player2Symbol, PlayerType.HUMAN);

    // Create game
    const game = new Game(randomUUID(), dto.boardSize || 3, [player1, player2]);

    // Save and return
    this.gameRepository.save(game);
    return game;
  }

  /**
   * Get game by ID.
   */
  getGame(id: string): Game {
    const game = this.gameRepository.findById(id);
    if (!game) {
      throw new NotFoundException(`Game with ID ${id} not found`);
    }
    return game;
  }

  /**
   * Get all games.
   */
  getAllGames(): Game[] {
    return this.gameRepository.findAll();
  }

  /**
   * Make a move in the game.
   */
  makeMove(gameId: string, dto: MakeMoveDto): Game {
    const game = this.getGame(gameId);

    // Validate game state
    if (game.gameState !== GameState.IN_PROGRESS) {
      throw new BadRequestException('Game has already ended');
    }

    // Validate position
    const { row, col } = dto;
    
    // Validate cell is empty
    try {
      const cell = game.board.getCell(row, col);
      if (!cell.isEmpty()) {
        throw new BadRequestException('Cell is already occupied');
      }
    } catch (error) {
      throw new BadRequestException('Invalid position');
    }

    // Get current player
    const currentPlayer = game.getCurrentPlayer();

    // Make the move
    game.board.getCell(row, col).setSymbol(currentPlayer.symbol);

    // Create move record
    const move = new Move(currentPlayer, row, col);
    game.addMove(move);

    // Check for winner
    const winner = this.checkWinner(game, move);
    if (winner) {
      game.endGame(winner);
      return game;
    }

    // Check for draw
    if (game.board.isFull()) {
      game.setDraw();
      return game;
    }

    // Switch turn
    game.switchTurn();

    // Save game state
    this.gameRepository.save(game);

    return game;
  }

  /**
   * Check if the move results in a win.
   * Uses Strategy Pattern - all strategies are checked.
   */
  private checkWinner(game: Game, move: Move): Player | null {
    for (const strategy of this.winningStrategies) {
      if (strategy.checkWin(game.board, move)) {
        return move.player;
      }
    }
    return null;
  }

  /**
   * Undo the last move.
   */
  undoMove(gameId: string): Game {
    const game = this.getGame(gameId);

    const undoneMove = game.undoLastMove();
    if (!undoneMove) {
      throw new BadRequestException('No moves to undo');
    }

    this.gameRepository.save(game);
    return game;
  }

  /**
   * Get board state (for display).
   */
  getBoardState(gameId: string): string[][] {
    const game = this.getGame(gameId);
    const board = game.board;
    const state: string[][] = [];

    for (let row = 0; row < board.size; row++) {
      const rowState: string[] = [];
      for (let col = 0; col < board.size; col++) {
        rowState.push(board.getCell(row, col).symbol || '-');
      }
      state.push(rowState);
    }

    return state;
  }

  /**
   * Check if current player is a bot.
   */
  isCurrentPlayerBot(gameId: string): boolean {
    const game = this.getGame(gameId);
    return game.getCurrentPlayer().playerType === PlayerType.BOT;
  }

  /**
   * Get a random valid move for the bot.
   */
  getBotMove(gameId: string): { row: number; col: number } {
    const game = this.getGame(gameId);
    const board = game.board;
    const emptyCells: { row: number; col: number }[] = [];

    for (let row = 0; row < board.size; row++) {
      for (let col = 0; col < board.size; col++) {
        if (board.getCell(row, col).isEmpty()) {
          emptyCells.push({ row, col });
        }
      }
    }

    if (emptyCells.length === 0) {
      throw new BadRequestException('No valid moves available');
    }

    // Random move (EASY difficulty)
    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    return emptyCells[randomIndex];
  }
}