import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import type { SessionUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateCommentDto, CreateNoteDto } from './notes.dto';
import { NotesService } from './notes.service';

@ApiTags('notes')
@Controller('notes')
export class NotesController {
  constructor(private readonly notes: NotesService) {}

  @Get()
  @ApiOperation({ summary: '发现页笔记流' })
  discover(@Query('cursor') cursor?: string, @Query('tag') tag?: string) {
    return this.notes.discover(cursor, tag);
  }

  @Get(':id')
  @ApiOperation({ summary: '笔记详情' })
  detail(@Param('id') id: string) {
    return this.notes.detail(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '创建草稿或发布笔记' })
  create(@CurrentUser() user: SessionUser, @Body() dto: CreateNoteDto) {
    return this.notes.create(user.id, dto);
  }

  @Post(':id/comments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '评论笔记' })
  comment(
    @CurrentUser() user: SessionUser,
    @Param('id') id: string,
    @Body() dto: CreateCommentDto,
  ) {
    return this.notes.comment(user.id, id, dto);
  }

  @Post(':id/like')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  like(@CurrentUser() user: SessionUser, @Param('id') id: string) {
    return this.notes.toggle(user.id, id, 'like');
  }

  @Post(':id/save')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  save(@CurrentUser() user: SessionUser, @Param('id') id: string) {
    return this.notes.toggle(user.id, id, 'save');
  }
}
