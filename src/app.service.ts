import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getApiStatus() {
    return {
      status: 'ok',
      message: 'Ecommerce API running',
    };
  }
}
