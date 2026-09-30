import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { signAccess } from '../../src/utils/tokens.js';

const app = createApp();

describe('Request Flow Validation API', () => {
  const token = signAccess({ id: 'dummy-id', systemRole: 'USER' });

  it('validates request payload before creation', async () => {
    const res = await request(app)
      .post('/api/v1/requests')
      .set('Authorization', `Bearer ${token}`)
      .send({
        projectId: '',
        receiverId: '',
      });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
