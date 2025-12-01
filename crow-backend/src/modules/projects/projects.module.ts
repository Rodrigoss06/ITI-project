import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { PrismaModule } from 'src/database/prisma/prisma.module';
import { RedisModule } from 'src/database/redis/redis.module';
import { ElasticModule } from 'src/database/elastic/elastic.module';

@Module({
  imports: [PrismaModule, RedisModule, ElasticModule],
  controllers: [ProjectsController],
  providers: [ProjectsService],
  exports: [ProjectsService],
})
export class ProjectsModule {}
