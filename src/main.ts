import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GameCli } from './game/cli/game.cli';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const gameCli = app.get(GameCli);
  await gameCli.start();
  await app.close();
}

bootstrap();