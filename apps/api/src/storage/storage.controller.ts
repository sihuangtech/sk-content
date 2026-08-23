import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import type { SessionUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateUploadDto } from './storage.dto';
import { StorageService } from './storage.service';

@ApiTags('uploads')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('uploads')
export class StorageController {
  constructor(private readonly storage: StorageService) {}

  @Post('presign')
  @ApiOperation({ summary: '创建 15 分钟有效的对象存储直传地址' })
  createUpload(@CurrentUser() user: SessionUser, @Body() dto: CreateUploadDto) {
    return this.storage.createUpload(user.id, dto);
  }
}
