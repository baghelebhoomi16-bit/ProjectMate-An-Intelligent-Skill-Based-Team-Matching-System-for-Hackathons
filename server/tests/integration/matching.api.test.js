import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../../src/app.js';
import { signAccess } from '../../src/utils/tokens.js';

const app = createApp();

describe('Matching & Search Integration API', () => {
  const token = signAccess({ id: 'dummy-id', systemRole: 'USER' });

  it('Q5 I: rejects skill filter with invalid proficiency', async () => {
    const res = await request(app)
      .get('/api/v1/users/search')
      .set('Authorization', `Bearer ${token}`)
      .query({ minExperience: 7 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('validates project required skills on creation', async () => {
    const res = await request(app)
      .post('/api/v1/projects')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Project Without Required Skills',
        description: 'Testing validation error handling',
        requiredSkills: [],
      });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });
});
