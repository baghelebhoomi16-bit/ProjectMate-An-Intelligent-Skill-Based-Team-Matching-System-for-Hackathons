import { AppError } from '../domain/errors.js';
import { logger } from '../config/logger.js';
import { env } from '../config/env.js';

export function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
  }

  // Handle Prisma unique constraint error
  if (err.code === 'P2002') {
    return res.status(409).json({
      error: {
        code: 'CONFLICT',
        message: 'A record with that unique value already exists.',
        details: err.meta,
      },
    });
  }

  // Handle Prisma record not found error
  if (err.code === 'P2025') {
    return res.status(404).json({
      error: {
        code: 'NOT_FOUND',
        message: 'Requested record was not found.',
      },
    });
  }

  logger.error({ err, path: req.path, method: req.method }, 'Unhandled Exception');

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message:
        env.NODE_ENV === 'production'
          ? 'An internal server error occurred.'
          : err.message || 'Internal error',
      ...(env.NODE_ENV !== 'production' ? { stack: err.stack } : {}),
    },
  });
}
