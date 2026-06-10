import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('app')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('run')
  async getHello() {
    console.log(
      'Received request to /app/run. Simulating long-running process...',
    );
    await this.sleep(50000); // Simulate a long-running process (10 seconds)
    console.log('Finished processing request to /app/run.');
    return this.appService.getHello();
  }

  sleep(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
