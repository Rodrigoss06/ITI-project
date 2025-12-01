import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma/prisma.service';
import { RedisService } from 'src/database/redis/redis.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ElasticService } from 'src/database/elastic/elastic.service';

@Injectable()
export class ProjectsService {
  private readonly cacheKey = 'popular_projects';

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly elastic: ElasticService,
  ) {}

  async create(data: CreateProjectDto) {
  const project = await this.prisma.project.create({
    data: {
      title: data.title,
      description: data.description,
      goalAmount: data.goalAmount,
      roi: data.roi,
      location: data.location,
    },
  });

  await this.elastic.index('projects', {
    id: project.id.toString(),
    document: project,
  });

  return project;
}


  async findAll() {
    // Buscar en caché
    const cached  = await this.redis.get<string>(this.cacheKey);
    if (cached) return JSON.parse(cached);

    // Si no hay caché → cargar de DB
    const projects = await this.prisma.project.findMany();

    // Guardar en caché con TTL 60s
    await this.redis.set(this.cacheKey, JSON.stringify(projects), 60);
    return projects;
  }

  async findOne(id: number) {
    const project = await this.prisma.project.findUnique({ where: { id } });
    if (!project) throw new NotFoundException(`Project ${id} not found`);
    return project;
  }

  async search(query: string) {
    const results = await this.elastic.search('projects', {
      query: {
        multi_match: {
          query,
          fields: ['title', 'description', 'location', 'status'],
        },
      },
    });

    return results.hits.hits.map((hit) => hit._source);
  }

  async update(id: number, data: UpdateProjectDto) {
    const project = await this.findOne(id);
    const updated = await this.prisma.project.update({ where: { id }, data });

    // Reindexar en Elasticsearch
    await this.elastic.update('projects', project.id.toString(), updated);

    // Invalidar caché
    await this.redis.del(this.cacheKey);

    return updated;
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.elastic.delete('projects', id.toString());
    await this.redis.del(this.cacheKey);
    return this.prisma.project.delete({ where: { id } });
  }
}
