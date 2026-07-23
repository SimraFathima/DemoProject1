import mongoose from 'mongoose';
import { AppError } from '../utils/AppError.js';

export function notFound(request, _response, next) {
  next(new AppError(`Route not found: ${request.method} ${request.originalUrl}`, 404, 'NOT_FOUND'));
}

export function errorHandler(error, _request, response, _next) {
  let status = error.statusCode ?? 500;
  let code = error.code ?? 'INTERNAL_ERROR';
  let message = error.message ?? 'Unexpected server error';
  let details = error.details;

  if (error.name === 'MulterError' || error.code === 'LIMIT_FILE_SIZE') {
    status = 413; code = 'UPLOAD_LIMIT_EXCEEDED'; message = 'Uploaded file exceeds the configured size limit';
  }

  if (error instanceof mongoose.Error.ValidationError) {
    status = 400; code = 'VALIDATION_ERROR';
    details = Object.values(error.errors).map(({ path, message: fieldMessage }) => ({ path, message: fieldMessage }));
    message = 'Request validation failed';
  }
  if (error.code === 11000) {
    status = 409; code = 'DUPLICATE_RESOURCE';
    details = Object.keys(error.keyPattern ?? {});
    message = 'A resource with the same unique value already exists';
  }
  if (error.name === 'ZodError') {
    status = 400; code = 'VALIDATION_ERROR'; message = 'Request validation failed'; details = error.issues;
  }

  if (process.env.NODE_ENV !== 'test') console.error(error);
  response.status(status).json({ success: false, error: { code, message, ...(details ? { details } : {}) } });
}