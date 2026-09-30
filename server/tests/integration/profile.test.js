import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { signAccess } from '../../src/utils/tokens.js';

const app = createApp();

describe('Profile Integration API', () => {
  const token = signAccess({ id: 'dummy-id', systemRole: 'USER' });

  it('P3 I: rejects invalid proficiency in profile update', async () => {
    const res = await request(app)
      .put('/api/v1/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({
        skills: [{ skillId: 'react', proficiency: 8 }],
      });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('rejects invalid weekly hours (> 80)', async () => {
    const res = await request(app)
      .put('/api/v1/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({
        weeklyHours: 120,
      });

    expect(res.status).toBe(400);
  });
});
