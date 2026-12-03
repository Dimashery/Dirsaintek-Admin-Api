import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ConfigService } from '@nestjs/config';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService)

  app.setGlobalPrefix('api');

  await app.listen(Number(config.get<string>('PORT', '4000')))


}
await bootstrap();
