import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const KEY_LENGTH = 64;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derivedKey = scryptSync(password, salt, KEY_LENGTH).toString('hex');
  return `${salt}:${derivedKey}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, originalHex] = parts;
  if (!salt || !originalHex) return false;

  const originalBuf = Buffer.from(originalHex, 'hex');
  const candidateBuf = scryptSync(password, salt, KEY_LENGTH);

  if (originalBuf.length !== candidateBuf.length) {
    return false;
  }

  return timingSafeEqual(originalBuf, candidateBuf);
}
