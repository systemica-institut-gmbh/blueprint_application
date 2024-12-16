import { app } from 'index';
import request from 'supertest';
import { describe, it, expect } from 'vitest';

describe('Demo Integration Test for /checkPageExist', () => {
  it('should return a status code', async () => {
    const response = await request(app)
      .post('/checkPageExist')
      .send({ urlTxt: 'test-url' });

    expect(response.status).toBeGreaterThanOrEqual(200);
    expect(response.status).toBeLessThan(500);
  });
});