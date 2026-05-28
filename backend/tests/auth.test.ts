import { describe, it, expect } from 'vitest';
import { generateSalt, hashPassword, verifyPassword } from '../src/auth/crypto';

describe('Auth Crypto Utils', () => {
  it('should generate different salts', () => {
    const salt1 = generateSalt();
    const salt2 = generateSalt();
    expect(salt1).not.toBe(salt2);
  });

  it('should verify a correctly hashed password', () => {
    const password = 'my-secret-password';
    const salt = generateSalt();
    const hash = hashPassword(password, salt);

    expect(verifyPassword(password, hash, salt)).toBe(true);
  });

  it('should fail verification for incorrect password', () => {
    const password = 'my-secret-password';
    const wrongPassword = 'wrong-password';
    const salt = generateSalt();
    const hash = hashPassword(password, salt);

    expect(verifyPassword(wrongPassword, hash, salt)).toBe(false);
  });
});
