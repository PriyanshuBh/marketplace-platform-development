import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error('[Error]', err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.code === '23505') {
    // PostgreSQL unique constraint violation
    return res.status(400).json({ error: 'This email is already registered' });
  }

  res.status(err.statusCode || 500).json({
    error: err.message || 'Internal server error',
  });
}
