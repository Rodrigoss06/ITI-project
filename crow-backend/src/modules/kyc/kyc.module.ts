import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { KycDocument, KycDocumentSchema } from '../../database/mongo/schemas/kyc-document.schema';
import { KycService } from './kyc.service';
import { KycController } from './kyc.controller';
import { MongoModule } from 'src/database/mongo/mongo.module';
import { S3Module } from 'src/database/s3/s3.module';
@Module({
  imports: [
    MongoModule,
    S3Module,
    MongooseModule.forFeature([{ name: KycDocument.name, schema: KycDocumentSchema }]),
  ],
  providers: [KycService],
  controllers: [KycController],
})
export class KycModule {}
