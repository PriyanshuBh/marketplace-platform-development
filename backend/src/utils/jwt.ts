import jwt from 'jsonwebtoken';
import { env } from '../config/env';

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}
export function generateToken(payload: TokenPayload): string {
  // Use a fallback or a type assertion to ensure these aren't undefined
  const secret = env.JWT_SECRET as string;
  const expiresIn = (env.JWT_EXPIRE || '1d') as any; 

  return jwt.sign(payload, secret, {
    expiresIn: expiresIn,
  });
}
export function verifyToken(token: string): TokenPayload {
  try {
    return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}

export function decodeToken(token: string): TokenPayload | null {
  try {
    return jwt.decode(token) as TokenPayload;
  } catch {
    return null;
  }
}
