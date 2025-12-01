// src/database/redis/redis.module.ts
import { Module, Global } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
import KeyvRedis from '@keyv/redis';
import { RedisService } from './redis.service';

@Global()
@Module({
  imports: [
    ConfigModule,
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const uri = configService.get<string>('REDIS_URI');
        const namespace =
          configService.get<string>('REDIS_NAMESPACE') ?? 'crow-backend';
        const defaultTtl =
          configService.get<number>('REDIS_DEFAULT_TTL') ?? 600_000; // ms

        // Este objeto es el "store" que espera Nest/cache-manager
        const redisStore = new KeyvRedis(uri, { namespace });

        return {
          stores: [redisStore],
          ttl: defaultTtl,
        };
      },
    }),
  ],
  providers: [RedisService],
  exports: [RedisService],
})
export class RedisModule {}
