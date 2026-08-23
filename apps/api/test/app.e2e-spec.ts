import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Server } from 'node:http';
import request from 'supertest';
import { AppController } from '../src/app.controller';

type HealthResponse = { status: string; timestamp: string };

describe('Health endpoint (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AppController],
    }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => app.close());

  it('GET /api/health', async () => {
    const response = await request(app.getHttpServer() as Server)
      .get('/api/health')
      .expect(200);
    const body = JSON.parse(response.text) as HealthResponse;
    expect(body.status).toBe('ok');
    expect(body.timestamp).toBeDefined();
  });
});
