import { describe, it, expect } from 'vitest';
import { signAccess, verifyAccess, hashToken, newRefreshToken } from '../../src/utils/tokens.js';

describe('tokens utils', () => {
  const user = { id: 'u-123', systemRole: 'USER' };

  it('AU7 U: generates valid 64-character sha256 hash', () => {
    const raw = 'sample-refresh-token';
    const hash1 = hashToken(raw);
    const hash2 = hashToken(raw);
    expect(hash1).toHaveLength(64);
    expect(hash1).toBe(hash2);

    const token1 = newRefreshToken();
    const token2 = newRefreshToken();
    expect(token1).not.toBe(token2);
  });

  it('AU8 U: signs and verifies access token, throws on tampered token', () => {
    const token = signAccess(user);
    const payload = verifyAccess(token);
    expect(payload.sub).toBe('u-123');
    expect(payload.role).toBe('USER');

    const tampered = token.slice(0, -4) + 'abcd';
    expect(() => verifyAccess(tampered)).toThrow();
  });
});
