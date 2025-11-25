import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { SERVER_CONFIG } from './shared/constants';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Enable CORS for frontend
  app.enableCors({
    origin: SERVER_CONFIG.CORS.ORIGIN,
    credentials: SERVER_CONFIG.CORS.CREDENTIALS,
  });

  const port = process.env.PORT ?? SERVER_CONFIG.PORT.DEFAULT;
  await app.listen(port);
  console.log(
    `Application is running on: ${SERVER_CONFIG.URL.BASE(Number(port))}`,
  );
}
void bootstrap();
