import { Module } from '@nestjs/common';
import { S3Service } from './s3.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { S3Client } from '@aws-sdk/client-s3';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: S3Client,
      useFactory: (config: ConfigService) => {
        return new S3Client({
          region: config.get<string>('AWS_REGION') || 'us-east-1',
          credentials: {
            accessKeyId: config.get<string>('AWS_ACCESS_KEY_ID') || '',
            secretAccessKey: config.get<string>('AWS_SECRET_ACCESS_KEY') || '',
          },
        });
      },
      inject: [ConfigService],
    },
    S3Service,
  ],
  exports: [S3Service],
})
export class S3Module {}
