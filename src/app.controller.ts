import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()   // global prefix = api thakle route hobe /api
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getRoot() {
    return this.appService.getApiStatus();
  }

  @Get('health')
  health() {
    return { server: 'alive' };
  }
}
