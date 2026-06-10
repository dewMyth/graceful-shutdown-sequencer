import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ShutdownSequencer } from './shutdown-handler';
import { Server } from 'http';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  console.log('Application is starting... on process :', process.pid);
  const server: Server = await app.listen(process.env.PORT ?? 3000);

  server.requestTimeout = 60000;

  new ShutdownSequencer().initiate(app, server);
}
bootstrap();
