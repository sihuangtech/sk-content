import { PrismaPg } from '@prisma/adapter-pg';
import { config } from 'dotenv';
import * as argon2 from 'argon2';
import { NoteStatus, PrismaClient } from '../src/generated/prisma/client';

config({ path: '../../.env' });
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

async function main() {
  const passwordHash = await argon2.hash('Demo123456!', { type: argon2.argon2id });
  const author = await prisma.user.upsert({ where: { email: 'aman@example.com' }, update: {}, create: { email: 'aman@example.com', handle: 'aman_kitchen', displayName: '阿满的厨房', passwordHash } });
  if (!(await prisma.note.findFirst({ where: { authorId: author.id } }))) {
    await prisma.note.create({ data: { authorId: author.id, title: '把夏天装进玻璃杯', body: '青梅、苏打水和一点点薄荷，适合午后的气泡饮。', status: NoteStatus.PUBLISHED, publishedAt: new Date(), tags: { create: { tag: { connectOrCreate: { where: { slug: '今日食谱' }, create: { slug: '今日食谱', label: '今日食谱' } } } } } } });
  }
}

main().finally(() => prisma.$disconnect());
