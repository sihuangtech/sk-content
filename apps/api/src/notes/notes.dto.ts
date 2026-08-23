import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { NoteStatus } from '../generated/prisma/enums';

export class CreateNoteDto {
  @ApiProperty()
  @IsString()
  @Length(1, 80)
  title!: string;

  @ApiProperty()
  @IsString()
  @Length(1, 5000)
  body!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @Length(1, 120)
  location?: string;

  @ApiPropertyOptional({ enum: NoteStatus })
  @IsOptional()
  @IsEnum(NoteStatus)
  status: NoteStatus = NoteStatus.PUBLISHED;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tagLabels: string[] = [];

  @ApiPropertyOptional({
    type: [String],
    description: '已直传完成的媒体资产 ID',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  mediaIds: string[] = [];
}

export class CreateCommentDto {
  @ApiProperty()
  @IsString()
  @Length(1, 1000)
  body!: string;
}
