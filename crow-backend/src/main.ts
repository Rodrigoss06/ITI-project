import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Crowdfunding API')
    .setDescription('API para usuarios, proyectos, inversiones, pagos...')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

    app.enableCors({
    origin: [
      'http://localhost:8080', // frontend dev
    ],
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  });
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);
  
    
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
