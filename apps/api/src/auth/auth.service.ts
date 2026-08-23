import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../database/prisma.service';
import { LoginDto, RegisterDto } from './auth.dto';

const publicUserSelect = {
  id: true,
  email: true,
  handle: true,
  displayName: true,
  avatarUrl: true,
} satisfies Prisma.UserSelect;

type PublicUser = {
  id: string;
  email: string;
  handle: string;
  displayName: string;
  avatarUrl: string | null;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();
    const handle = dto.handle.trim().toLowerCase();
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ email }, { handle }] },
      select: { id: true },
    });
    if (existing) throw new ConflictException('邮箱或用户名已被使用');

    const user = await this.prisma.user.create({
      data: {
        email,
        handle,
        displayName: dto.displayName.trim(),
        passwordHash: await argon2.hash(dto.password, {
          type: argon2.argon2id,
        }),
      },
      select: publicUserSelect,
    });
    return this.createSession(user);
  }

  async login(dto: LoginDto) {
    const account = dto.account.trim().toLowerCase();
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ email: account }, { handle: account }] },
      select: { ...publicUserSelect, passwordHash: true },
    });
    if (!user || !(await argon2.verify(user.passwordHash, dto.password))) {
      throw new UnauthorizedException('账号或密码不正确');
    }
    return this.createSession({
      id: user.id,
      email: user.email,
      handle: user.handle,
      displayName: user.displayName,
      avatarUrl: user.avatarUrl,
    });
  }

  private async createSession(user: PublicUser) {
    const expiresIn = Number(
      this.config.get('JWT_EXPIRES_IN_SECONDS', '604800'),
    );
    const accessToken = await this.jwt.signAsync(
      { sub: user.id, handle: user.handle },
      { expiresIn },
    );
    return { accessToken, user };
  }
}
