import { Module } from '@nestjs/common';
import { MongoModule } from './database/mongo/mongo.module';
import { RedisModule } from './database/redis/redis.module';
import { ElasticModule } from './database/elastic/elastic.module';
import { PrismaModule } from './database/prisma/prisma.module';
import { S3Module } from './database/s3/s3.module';
import { ConfigModule } from '@nestjs/config';
import { CacheModule } from '@nestjs/cache-manager';
import { HealthModule } from './modules/health/health.module';
import { KycModule } from "./modules/kyc/kyc.module";
import { UsersModule } from "./modules/users/users.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { AuthModule } from "./modules/auth/auth.module";
import { AdminModule } from "./modules/admin/admin.module";
import { UploadsModule } from "./modules/uploads/uploads.module";
import { PaymentsModule } from "./modules/payments/payments.module";
import { InvestmentsModule } from "./modules/investments/investments.module";
import KeyvRedis from '@keyv/redis';
import Keyv  from 'keyv';




@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
    envFilePath: `.env.${process.env.NODE_ENV}`,
  }),S3Module, PrismaModule, MongoModule, RedisModule, HealthModule, KycModule, UsersModule, ProjectsModule, AuthModule, AdminModule, UploadsModule, PaymentsModule, InvestmentsModule, ElasticModule,
  CacheModule.registerAsync({
      useFactory: async () => {
        const keyv = new Keyv({
              store: new KeyvRedis('redis://localhost:6379'),
              ttl: 1000 * 60 * 5,
            });
        return {
          store:keyv,
        };
      },
      isGlobal: true,
    }),
],
})
export class AppModule {}
