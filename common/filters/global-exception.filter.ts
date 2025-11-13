/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { QueryFailedError } from 'typeorm';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let type = 'about:blank';
    let title = 'Internal Server Error';
    let detail = exception.message || 'An unexpected error occurred';
    let errors: any = undefined;

    // Si es HttpException estándar
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      if (typeof res === 'object' && res !== null) {
        detail =
          typeof res === 'object' && 'message' in res
            ? (res as any).message || detail
            : detail;
        errors =
          typeof res === 'object' && 'errors' in res
            ? (res as any).errors
            : undefined;
      } else if (typeof res === 'string') {
        detail = res;
      }
      title = exception.name;
    }

    // Si es error de TypeORM por UUID inválido
    if (
      exception instanceof QueryFailedError &&
      exception.message.includes('invalid input syntax for type uuid')
    ) {
      status = HttpStatus.BAD_REQUEST;
      title = 'Invalid UUID';
      detail = 'El id debe ser un UUID válido';
      type = 'https://tools.ietf.org/html/rfc4122';
    }

    response.status(status).json({
      type,
      title,
      status,
      detail,
      instance: request.originalUrl,
      errors,
    });
  }
}
