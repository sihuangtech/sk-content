import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsString, IsUrl } from 'class-validator';
import { MediaKind } from '../generated/prisma/enums';

export class RegisterMediaDto {
  @ApiProperty({ enum: MediaKind })
  @IsEnum(MediaKind)
  kind!: MediaKind;

  @ApiProperty()
  @IsString()
  objectKey!: string;

  @ApiProperty()
  @IsUrl({ require_tld: false })
  publicUrl!: string;
}
