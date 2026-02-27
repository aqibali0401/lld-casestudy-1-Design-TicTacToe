import { Injectable } from '@nestjs/common';
import { Game } from '../models';

/**
 * Repository for storing and retrieving games.
 * 
 * Why Repository Pattern?
 * - Separates data access from business logic (SRP)
 * - Easy to switch storage (Memory → Database)
 * - Single point of data access
 * 
 * Currently uses in-memory Map.
 * Can be replaced with TypeORM/Mongoose later.
 */
@Injectable()
export class GameRepository {
  // In-memory storage
  private games: Map<string, Game> = new Map();

  /**
   * Save a game.
   */
  save(game: Game): void {
    this.games.set(game.id, game);
  }

  /**
   * Find game by ID.
   */
  findById(id: string): Game | undefined {
    return this.games.get(id);
  }

  /**
   * Find all games.
   */
  findAll(): Game[] {
    return Array.from(this.games.values());
  }

  /**
   * Delete a game.
   */
  delete(id: string): boolean {
    return this.games.delete(id);
  }

  /**
   * Check if game exists.
   */
  exists(id: string): boolean {
    return this.games.has(id);
  }
}