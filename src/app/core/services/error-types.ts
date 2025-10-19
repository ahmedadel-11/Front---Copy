/**
 * Application error types
 * Centralized error definitions following error handling best practices
 */

/**
 * Base application error class
 */
export abstract class AppError extends Error {
  abstract readonly code: string;
  abstract readonly statusCode: number;
  public readonly timestamp: Date;
  public readonly correlationId: string;

  constructor(
    message: string,
    public readonly context?: Record<string, any>
  ) {
    super(message);
    this.name = this.constructor.name;
    this.timestamp = new Date();
    this.correlationId = this.generateCorrelationId();
    
    // Maintain proper stack trace
    if (typeof (Error as any).captureStackTrace === 'function') {
      (Error as any).captureStackTrace(this, this.constructor);
    } else {
      this.stack = (new Error()).stack;
    }
  }

  private generateCorrelationId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Converts error to JSON for logging
   */
  public toJSON(): object {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      statusCode: this.statusCode,
      timestamp: this.timestamp,
      correlationId: this.correlationId,
      context: this.context,
      stack: this.stack
    };
  }
}

/**
 * Validation error class
 */
export class ValidationError extends AppError {
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;

  constructor(
    message: string,
    public readonly field?: string,
    public readonly value?: any,
    context?: Record<string, any>
  ) {
    super(message, { ...context, field, value });
  }
}

/**
 * Business rule violation error
 */
export class BusinessRuleError extends AppError {
  readonly code = 'BUSINESS_RULE_ERROR';
  readonly statusCode = 422;

  constructor(
    message: string,
    public readonly rule: string,
    context?: Record<string, any>
  ) {
    super(message, { ...context, rule });
  }
}

/**
 * Not found error
 */
export class NotFoundError extends AppError {
  readonly code = 'NOT_FOUND_ERROR';
  readonly statusCode = 404;

  constructor(
    resource: string,
    identifier?: string | number,
    context?: Record<string, any>
  ) {
    const message = identifier 
      ? `${resource} with identifier '${identifier}' not found`
      : `${resource} not found`;
    
    super(message, { ...context, resource, identifier });
  }
}

/**
 * Unauthorized error
 */
export class UnauthorizedError extends AppError {
  readonly code = 'UNAUTHORIZED_ERROR';
  readonly statusCode = 401;

  constructor(
    message: string = 'Authentication required',
    context?: Record<string, any>
  ) {
    super(message, context);
  }
}

/**
 * Forbidden error
 */
export class ForbiddenError extends AppError {
  readonly code = 'FORBIDDEN_ERROR';
  readonly statusCode = 403;

  constructor(
    message: string = 'Access denied',
    public readonly requiredPermission?: string,
    context?: Record<string, any>
  ) {
    super(message, { ...context, requiredPermission });
  }
}

/**
 * Network error
 */
export class NetworkError extends AppError {
  readonly code = 'NETWORK_ERROR';
  readonly statusCode = 0;

  constructor(
    message: string = 'Network connection failed',
    public readonly originalError?: Error,
    context?: Record<string, any>
  ) {
    super(message, { ...context, originalError: originalError?.message });
  }
}

/**
 * Server error
 */
export class ServerError extends AppError {
  readonly code = 'SERVER_ERROR';
  readonly statusCode = 500;

  constructor(
    message: string = 'Internal server error',
    public readonly originalError?: Error,
    context?: Record<string, any>
  ) {
    super(message, { ...context, originalError: originalError?.message });
  }
}

/**
 * Timeout error
 */
export class TimeoutError extends AppError {
  readonly code = 'TIMEOUT_ERROR';
  readonly statusCode = 408;

  constructor(
    operation: string,
    timeout: number,
    context?: Record<string, any>
  ) {
    super(`Operation '${operation}' timed out after ${timeout}ms`, { 
      ...context, 
      operation, 
      timeout 
    });
  }
}

/**
 * Conflict error
 */
export class ConflictError extends AppError {
  readonly code = 'CONFLICT_ERROR';
  readonly statusCode = 409;

  constructor(
    message: string,
    public readonly conflictingResource?: string,
    context?: Record<string, any>
  ) {
    super(message, { ...context, conflictingResource });
  }
}

/**
 * Rate limit error
 */
export class RateLimitError extends AppError {
  readonly code = 'RATE_LIMIT_ERROR';
  readonly statusCode = 429;

  constructor(
    message: string = 'Rate limit exceeded',
    public readonly retryAfter?: number,
    context?: Record<string, any>
  ) {
    super(message, { ...context, retryAfter });
  }
}

/**
 * Configuration error
 */
export class ConfigurationError extends AppError {
  readonly code = 'CONFIGURATION_ERROR';
  readonly statusCode = 500;

  constructor(
    configKey: string,
    message?: string,
    context?: Record<string, any>
  ) {
    super(
      message || `Configuration error for key '${configKey}'`, 
      { ...context, configKey }
    );
  }
}