import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { NoteStatus } from '../generated/prisma/enums';
import { CreateCommentDto, CreateNoteDto } from './notes.dto';

const noteInclude = {
  author: {
    select: { id: true, handle: true, displayName: true, avatarUrl: true },
  },
  media: { orderBy: { createdAt: 'asc' as const } },
  tags: { include: { tag: true } },
  _count: { select: { likes: true, saves: true, comments: true } },
} as const;

@Injectable()
export class NotesService {
  constructor(private readonly prisma: PrismaService) {}

  discover(cursor?: string, tag?: string) {
    return this.prisma.note.findMany({
      where: {
        status: NoteStatus.PUBLISHED,
        ...(tag
          ? { tags: { some: { tag: { slug: this.slugify(tag) } } } }
          : {}),
      },
      include: noteInclude,
      orderBy: { publishedAt: 'desc' },
      take: 30,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    });
  }

  async detail(id: string) {
    const note = await this.prisma.note.findFirst({
      where: { id, status: NoteStatus.PUBLISHED },
      include: noteInclude,
    });
    if (!note) throw new NotFoundException('笔记不存在');
    return note;
  }

  create(authorId: string, dto: CreateNoteDto) {
    const labels = [
      ...new Set(dto.tagLabels.map((item) => item.trim()).filter(Boolean)),
    ].slice(0, 10);
    return this.prisma.note.create({
      data: {
        authorId,
        title: dto.title.trim(),
        body: dto.body.trim(),
        location: dto.location?.trim(),
        status: dto.status,
        publishedAt: dto.status === NoteStatus.PUBLISHED ? new Date() : null,
        media: { connect: dto.mediaIds.map((id) => ({ id })) },
        tags: {
          create: labels.map((label) => ({
            tag: {
              connectOrCreate: {
                where: { slug: this.slugify(label) },
                create: { slug: this.slugify(label), label },
              },
            },
          })),
        },
      },
      include: noteInclude,
    });
  }

  async comment(authorId: string, noteId: string, dto: CreateCommentDto) {
    await this.detail(noteId);
    return this.prisma.comment.create({
      data: { noteId, authorId, body: dto.body.trim() },
      include: {
        author: {
          select: {
            id: true,
            handle: true,
            displayName: true,
            avatarUrl: true,
          },
        },
      },
    });
  }

  async toggle(userId: string, noteId: string, kind: 'like' | 'save') {
    await this.detail(noteId);
    const key = { userId_noteId: { userId, noteId } };
    if (kind === 'like') {
      const existing = await this.prisma.like.findUnique({ where: key });
      if (existing) await this.prisma.like.delete({ where: key });
      else await this.prisma.like.create({ data: { userId, noteId } });
      return {
        active: !existing,
        count: await this.prisma.like.count({ where: { noteId } }),
      };
    }
    const existing = await this.prisma.save.findUnique({ where: key });
    if (existing) await this.prisma.save.delete({ where: key });
    else await this.prisma.save.create({ data: { userId, noteId } });
    return {
      active: !existing,
      count: await this.prisma.save.count({ where: { noteId } }),
    };
  }

  private slugify(value: string) {
    return value
      .trim()
      .toLowerCase()
      .replace(/^#/, '')
      .replace(/\s+/g, '-')
      .slice(0, 60);
  }
}
