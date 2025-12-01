import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PrismaModule } from 'src/database/prisma/prisma.module';
import { MongoModule } from 'src/database/mongo/mongo.module';

import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { AuditLog, AuditLogSchema } from '../../database/mongo/schemas/audit-log.schema';

@Module({
  imports: [
    PrismaModule,
    MongoModule,
    MongooseModule.forFeature([
      { name: AuditLog.name, schema: AuditLogSchema },
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
  exports: [AdminService],
})
export class AdminModule {}
