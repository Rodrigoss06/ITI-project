import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    // Lo mínimo para que K8s diga "OK"
    return { status: 'ok' };
  }
}

