import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('system')
@Controller()
export class AppController {
  @Get('health')
  @ApiOperation({ summary: '服务存活检查' })
  health() {
    return {
      status: 'ok',
      service: 'sk-content-api',
      timestamp: new Date().toISOString(),
    };
  }
}
