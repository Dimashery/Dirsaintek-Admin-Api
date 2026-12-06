import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { HealthModule } from './health/health.module.js';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';

@Module({
  imports: [HealthModule, ConfigModule.forRoot({isGlobal: true}), PrismaModule],
  controllers: [AppController],
  providers: [AppService],
})


export class AppModule {}
