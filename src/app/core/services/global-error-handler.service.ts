import { Injectable, ErrorHandler, Inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { ILogger } from '../abstractions/logger.interface';
import { 
  AppError, 
  ValidationError, 
  NotFoundError, 
  UnauthorizedError,
  ForbiddenError,
  NetworkError,
  ServerError,
  TimeoutError,
  ConflictError,
  RateLimitError
} from './error-types';

// Injection token for ILogger
export const LOGGER_SERVICE_TOKEN = 'ILogger';

/**
 * Global error handler service
 * Implements centralized error handling strategy
 */
@Injectable({
  providedIn: 'root'
})
export class GlobalErrorHandlerService implements ErrorHandler {
  
  constructor(@Inject(LOGGER_SERVICE_TOKEN) private logger: ILogger) {}

  /**
   * Handles all uncaught errors in the application
   */
  handleError(error: any): void {
    const appError = this.transformError(error);
    this.logError(appError);
    this.notifyUser(appError);
  }

  /**
   * Transforms various error types to AppError
   */
  private transformError(error: any): AppError {
    // If already an AppError, return as-is
    if (error instanceof AppError) {
      return error;
    }

    // Handle HTTP errors
    if (error instanceof HttpErrorResponse) {
      return this.transformHttpError(error);
    }

    // Handle Angular errors
    if (error?.rejection instanceof HttpErrorResponse) {
      return this.transformHttpError(error.rejection);
    }

    // Handle Promise rejections
    if (error?.promise) {
      return new ServerError('Promise rejection occurred', error);
    }

    // Handle network errors
    if (error?.name === 'NetworkError' || error?.message?.includes('network')) {
      return new NetworkError(error.message || 'Network error occurred', error);
    }

    // Handle timeout errors
    if (error?.name === 'TimeoutError' || error?.code === 'TIMEOUT') {
      return new TimeoutError('Request timeout', error.timeout || 30000);
    }

    // Default to server error
    return new ServerError(error?.message || 'An unexpected error occurred', error);
  }

  /**
   * Transforms HTTP errors to appropriate AppError types
   */
  private transformHttpError(httpError: HttpErrorResponse): AppError {
    const context = {
      url: httpError.url,
      status: httpError.status,
      statusText: httpError.statusText,
      headers: this.extractHeaders(httpError.headers)
    };

    switch (httpError.status) {
      case 400:
        return new ValidationError(
          this.extractErrorMessage(httpError) || 'Invalid request',
          undefined,
          undefined,
          context
        );

      case 401:
        return new UnauthorizedError(
          this.extractErrorMessage(httpError) || 'Authentication required',
          context
        );

      case 403:
        return new ForbiddenError(
          this.extractErrorMessage(httpError) || 'Access denied',
          undefined,
          context
        );

      case 404:
        return new NotFoundError(
          'Resource',
          httpError.url || '',
          context
        );

      case 409:
        return new ConflictError(
          this.extractErrorMessage(httpError) || 'Conflict occurred',
          undefined,
          context
        );

      case 422:
        return new ValidationError(
          this.extractErrorMessage(httpError) || 'Validation failed',
          undefined,
          undefined,
          context
        );

      case 429:
        const retryAfter = httpError.headers.get('Retry-After');
        return new RateLimitError(
          this.extractErrorMessage(httpError) || 'Rate limit exceeded',
          retryAfter ? parseInt(retryAfter, 10) : undefined,
          context
        );

      case 0:
        return new NetworkError(
          'Network connection failed',
          undefined,
          context
        );

      default:
        if (httpError.status >= 500) {
          return new ServerError(
            this.extractErrorMessage(httpError) || 'Server error occurred',
            undefined,
            context
          );
        } else {
          return new ServerError(
            this.extractErrorMessage(httpError) || 'Unknown error occurred',
            undefined,
            context
          );
        }
    }
  }

  /**
   * Extracts error message from HTTP response
   */
  private extractErrorMessage(httpError: HttpErrorResponse): string | null {
    if (typeof httpError.error === 'string') {
      return httpError.error;
    }

    if (httpError.error?.message) {
      return httpError.error.message;
    }

    if (httpError.error?.error) {
      return httpError.error.error;
    }

    if (httpError.message) {
      return httpError.message;
    }

    return null;
  }

  /**
   * Extracts relevant headers for logging
   */
  private extractHeaders(headers: any): Record<string, string> {
    const relevantHeaders: Record<string, string> = {};
    
    if (headers?.get) {
      const headerNames = ['content-type', 'authorization', 'x-request-id', 'x-correlation-id'];
      headerNames.forEach(name => {
        const value = headers.get(name);
        if (value) {
          relevantHeaders[name] = name === 'authorization' ? '[REDACTED]' : value;
        }
      });
    }

    return relevantHeaders;
  }

  /**
   * Logs error with appropriate level
   */
  private logError(error: AppError): void {
    const logContext = {
      correlationId: error.correlationId,
      code: error.code,
      statusCode: error.statusCode,
      context: error.context
    };

    if (error.statusCode >= 500) {
      this.logger.error(error.message, error, logContext);
    } else if (error.statusCode >= 400) {
      this.logger.warn(error.message, logContext);
    } else {
      this.logger.info(error.message, logContext);
    }
  }

  /**
   * Notifies user about the error (could integrate with toast service)
   */
  private notifyUser(error: AppError): void {
    // In a real application, this would integrate with a notification service
    // For now, we'll just log to console in development
    if (!this.isProduction()) {
      console.group(`🚨 Application Error [${error.code}]`);
      console.error('Message:', error.message);
      console.error('Correlation ID:', error.correlationId);
      console.error('Context:', error.context);
      console.error('Stack:', error.stack);
      console.groupEnd();
    }
  }

  /**
   * Checks if running in production
   */
  private isProduction(): boolean {
    // This should come from environment configuration
    return false; // For now, always show detailed errors
  }
}

/**
 * Error mapper utility for converting domain errors
 */
export class ErrorMapper {
  
  /**
   * Maps validation errors from form controls
   */
  static mapValidationErrors(errors: Record<string, any>, fieldName: string): ValidationError[] {
    const validationErrors: ValidationError[] = [];

    Object.keys(errors).forEach(key => {
      const error = errors[key];
      let message: string;

      switch (key) {
        case 'required':
          message = `${fieldName} is required`;
          break;
        case 'email':
          message = `${fieldName} must be a valid email address`;
          break;
        case 'minlength':
          message = `${fieldName} must be at least ${error.requiredLength} characters`;
          break;
        case 'maxlength':
          message = `${fieldName} cannot exceed ${error.requiredLength} characters`;
          break;
        case 'min':
          message = `${fieldName} must be at least ${error.min}`;
          break;
        case 'max':
          message = `${fieldName} cannot exceed ${error.max}`;
          break;
        case 'pattern':
          message = `${fieldName} format is invalid`;
          break;
        default:
          message = `${fieldName} is invalid`;
      }

      validationErrors.push(new ValidationError(message, fieldName, error.actualValue));
    });

    return validationErrors;
  }

  /**
   * Creates user-friendly error message
   */
  static getUserFriendlyMessage(error: AppError): string {
    switch (error.code) {
      case 'VALIDATION_ERROR':
        return error.message;
      case 'NOT_FOUND_ERROR':
        return 'The requested item could not be found.';
      case 'UNAUTHORIZED_ERROR':
        return 'Please log in to access this feature.';
      case 'FORBIDDEN_ERROR':
        return 'You do not have permission to perform this action.';
      case 'NETWORK_ERROR':
        return 'Please check your internet connection and try again.';
      case 'TIMEOUT_ERROR':
        return 'The request is taking longer than expected. Please try again.';
      case 'RATE_LIMIT_ERROR':
        return 'Too many requests. Please wait a moment and try again.';
      case 'SERVER_ERROR':
        return 'A server error occurred. Please try again later.';
      default:
        return 'An unexpected error occurred. Please try again.';
    }
  }
}