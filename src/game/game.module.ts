import { Module } from '@nestjs/common';
import { GameService } from './services/game.service';
import { GameRepository } from './repositories/game.repository';
import { GameCli } from './cli/game.cli';

/**
 * Game Module
 *
 * Registers all game-related components.
 * NestJS uses this for Dependency Injection.
 */
@Module({
  providers: [GameService, GameRepository, GameCli],
  exports: [GameService],
})
export class GameModule { }
