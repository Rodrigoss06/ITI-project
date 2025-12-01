import { Module } from '@nestjs/common';
import { UploadsService } from './uploads.service';
import { UploadsController } from './uploads.controller';
import { S3Module } from 'src/database/s3/s3.module';
import { PrismaModule } from 'src/database/prisma/prisma.module';

@Module({
  imports: [S3Module, PrismaModule],
  controllers: [UploadsController],
  providers: [UploadsService],
  exports: [UploadsService],
})
export class UploadsModule {}
