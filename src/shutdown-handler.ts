import { INestApplication } from '@nestjs/common';
import { Server } from 'http';

export class ShutdownSequencer {
  constructor() {}

  async initiate(app: INestApplication, server: Server) {
    process.on('SIGTERM', async () => {
      console.log('Received SIGTERM. Initiating graceful shutdown...');

      server.getConnections((err, count) => {
        if (err) {
          console.error('Error getting connections:', err);
          return;
        }
        console.log(`Current active connections: ${count}`);
      });

      await app
        .close() // You don't need to manually check the connections here, NestJS will handle it
        .then(() => {
          console.log('Application shutdown complete. Exiting process.');
          process.exit(0);
        })
        .catch((error) => {
          console.error('Error during application shutdown:', error);
          process.exit(1);
        });
    });
  }
}
