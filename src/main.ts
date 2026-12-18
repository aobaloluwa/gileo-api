
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { json, urlencoded } from 'express';
import helmet from 'helmet';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });
  const configService = app.get(ConfigService);

  // Increase payload limit for JSON and urlencoded requests (e.g. image uploads & product updates)
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ limit: '50mb', extended: true }));

  // Add security-related HTTP headers.
  app.use(helmet());

  // Give all API endpoints a consistent prefix.
  app.setGlobalPrefix('api/v1');

  // Allow only explicitly configured browser origins.
  const corsOrigins = configService
    .getOrThrow<string>('CORS_ORIGINS')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({
    origin: corsOrigins.includes('*') ? true : corsOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With'],
  });

  // Validate incoming request data.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Describe Gileo's API for Swagger.
  
const swaggerConfig = new DocumentBuilder()
  .setTitle('Gileo API')
  .setDescription(
    'API documentation for Gileo, the Portable Intelligent Health Identity platform.',
  )
  .setVersion('1.0')
  .addBearerAuth(
    {
      type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',
      description: 'Enter your Gileo access token',
    },
    'bearer',
  )
  .build();


  const swaggerDocument = SwaggerModule.createDocument(
    app,
    swaggerConfig,
  );

  // Keep interactive API documentation out of production.
  if (configService.get<string>('NODE_ENV') !== 'production') {
    SwaggerModule.setup('api/docs', app, swaggerDocument);
  }

  const port = configService.get<number>('PORT', 3000);

  await app.listen(port);

  console.log(`Gileo API is running on port ${port}`);
}

bootstrap();
