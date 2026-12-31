import { NestFactory } from '@nestjs/core';
import { ItemsModule } from './items/items.module';
import { ValidationPipe, BadRequestException } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(ItemsModule);
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      errorHttpStatusCode: 400,
      exceptionFactory: (errors) => {
        const messages = errors.map((e) =>
          Object.values(e.constraints || {}).join(', ')
        );
        return new BadRequestException(messages);
      },
    })
  );
  await app.listen(3000);
  console.log('Server is running on http://localhost:3000');
}
bootstrap();
