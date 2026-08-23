import { ApiProperty } from '@nestjs/swagger';
import { IsIn, IsString, MaxLength } from 'class-validator';

export class CreateUploadDto {
  @ApiProperty({ example: 'image/jpeg' })
  @IsIn([
    'image/jpeg',
    'image/png',
    'image/webp',
    'video/mp4',
    'video/quicktime',
  ])
  contentType!: string;

  @ApiProperty({ example: 'photo.jpg' })
  @IsString()
  @MaxLength(180)
  fileName!: string;
}
