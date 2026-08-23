import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './database/prisma.module';
import { MediaModule } from './media/media.module';
import { NotesModule } from './notes/notes.module';
import { StorageModule } from './storage/storage.module';
import { validateEnvironment } from './config/environment';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['../../.env', '.env'],
      validate: validateEnvironment,
    }),
    BullModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        connection: {
          url: config.get<string>('REDIS_URL', 'redis://localhost:6382'),
        },
      }),
    }),
    PrismaModule,
    AuthModule,
    MediaModule,
    NotesModule,
    StorageModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
