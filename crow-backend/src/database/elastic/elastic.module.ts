import { Module } from '@nestjs/common';
import { ElasticsearchModule } from '@nestjs/elasticsearch';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ElasticService } from './elastic.service';
@Module({
  imports: [
    ConfigModule,
    ElasticsearchModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        node: configService.get<string>('ELASTICSEARCH_NODE') || 'http://localhost:9200',
        auth: {
          username: configService.get<string>('ELASTICSEARCH_USERNAME') || 'elastic',
          password: configService.get<string>('ELASTICSEARCH_PASSWORD') || 'changeme',
        },
        // Opciones adicionales
        maxRetries: 3,
        requestTimeout: 60000,
        sniffOnStart: true,
      }),
      inject: [ConfigService],
    }),
  ],
    providers: [ElasticService],

  exports: [ElasticService],
})
export class ElasticModule {}
