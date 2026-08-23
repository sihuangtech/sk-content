import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import type { SessionUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../database/prisma.service';
import { UploadStatus } from '../generated/prisma/enums';
import { RegisterMediaDto } from './media.dto';

@ApiTags('media')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('media')
export class MediaController {
  constructor(private readonly prisma: PrismaService) {}

  @Post('register')
  @ApiOperation({ summary: '直传完成后登记媒体资产' })
  register(@CurrentUser() user: SessionUser, @Body() dto: RegisterMediaDto) {
    return this.prisma.mediaAsset.create({
      data: {
        ownerId: user.id,
        kind: dto.kind,
        objectKey: dto.objectKey,
        publicUrl: dto.publicUrl,
        status: UploadStatus.READY,
      },
    });
  }
}
