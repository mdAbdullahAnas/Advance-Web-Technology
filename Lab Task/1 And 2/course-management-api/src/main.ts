import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as fs from 'fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );



  const uploadPath = './uploads';

  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
  }

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();