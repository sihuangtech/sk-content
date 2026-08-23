import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { CreateUploadDto } from './storage.dto';

@Injectable()
export class StorageService {
  private readonly client: S3Client;

  constructor(private readonly config: ConfigService) {
    this.client = new S3Client({
      region: config.get('S3_REGION', 'us-east-1'),
      endpoint: config.get<string>('S3_ENDPOINT'),
      forcePathStyle: config.get('S3_FORCE_PATH_STYLE', 'true') === 'true',
      credentials: {
        accessKeyId: config.getOrThrow<string>('S3_ACCESS_KEY'),
        secretAccessKey: config.getOrThrow<string>('S3_SECRET_KEY'),
      },
    });
  }

  async createUpload(ownerId: string, dto: CreateUploadDto) {
    const extension = extname(dto.fileName)
      .toLowerCase()
      .replace(/[^.a-z0-9]/g, '');
    const objectKey = `uploads/${ownerId}/${randomUUID()}${extension}`;
    const command = new PutObjectCommand({
      Bucket: this.config.getOrThrow<string>('S3_BUCKET'),
      Key: objectKey,
      ContentType: dto.contentType,
    });
    const uploadUrl = await getSignedUrl(this.client, command, {
      expiresIn: 900,
    });
    const publicBase = this.config
      .getOrThrow<string>('PUBLIC_MEDIA_URL')
      .replace(/\/$/, '');
    return {
      objectKey,
      uploadUrl,
      publicUrl: `${publicBase}/${objectKey}`,
      expiresIn: 900,
    };
  }
}
