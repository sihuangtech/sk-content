import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsString,
  Length,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'lin@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'lin_xia' })
  @Matches(/^[a-z0-9_]+$/, { message: '用户名只能包含小写字母、数字和下划线' })
  @Length(3, 24)
  handle!: string;

  @ApiProperty({ example: '林夏' })
  @IsString()
  @Length(1, 40)
  displayName!: string;

  @ApiProperty({ minLength: 8, maxLength: 72 })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password!: string;
}

export class LoginDto {
  @ApiProperty({ description: '邮箱或用户名' })
  @IsString()
  @Length(3, 120)
  account!: string;

  @ApiProperty()
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password!: string;
}
