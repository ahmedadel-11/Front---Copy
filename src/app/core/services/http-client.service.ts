import { Injectable, Inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, timer } from 'rxjs';
import { catchError, retry, timeout, map, finalize } from 'rxjs/operators';
import { IHttpClient, ApiResponse, PaginatedResponse } from '../abstractions/http-client.interface';
import { ILogger, LOGGER_SERVICE_TOKEN } from '../abstractions/logger.interface';
import { IConfigurationService, CONFIGURATION_SERVICE_TOKEN } from '../abstractions/configuration.interface';
import { 
  NetworkError, 
  TimeoutError, 
  ServerError, 
  ValidationError,
  NotFoundError,
  UnauthorizedError,
  ForbiddenError
} from './error-types';

/**
 * Enhanced HTTP client service
 * Implements retry logic, timeout, logging, and error handling
 */
@Injectable({
  providedIn: 'root'
})
export class HttpClientService implements IHttpClient {
  private readonly defaultTimeout: number;
  private readonly maxRetryAttempts: number;
  private readonly retryDelay: number;

  constructor(
    private http: HttpClient,
    @Inject(LOGGER_SERVICE_TOKEN) private logger: ILogger,
    @Inject(CONFIGURATION_SERVICE_TOKEN) private config: IConfigurationService
  ) {
    this.defaultTimeout = this.config.get<number>('api.timeout') || 30000;
    this.maxRetryAttempts = this.config.get<number>('api.retryAttempts') || 3;
    this.retryDelay = this.config.get<number>('api.retryDelay') || 1000;
  }

  /**
   * Performs GET request
   */
  get<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.executeRequest<T>('GET', url, null, options);
  }

  /**
   * Performs POST request
   */
  post<T>(url: string, body: any, options?: HttpRequestOptions): Observable<T> {
    return this.executeRequest<T>('POST', url, body, options);
  }

  /**
   * Performs PUT request
   */
  put<T>(url: string, body: any, options?: HttpRequestOptions): Observable<T> {
    return this.executeRequest<T>('PUT', url, body, options);
  }

  /**
   * Performs PATCH request
   */
  patch<T>(url: string, body: any, options?: HttpRequestOptions): Observable<T> {
    return this.executeRequest<T>('PATCH', url, body, options);
  }

  /**
   * Performs DELETE request
   */
  delete<T>(url: string, options?: HttpRequestOptions): Observable<T> {
    return this.executeRequest<T>('DELETE', url, null, options);
  }

  /**
   * Gets paginated data
   */
  getPaginated<T>(
    url: string, 
    page: number = 1, 
    pageSize: number = 10,
    options?: HttpRequestOptions
  ): Observable<PaginatedResponse<T>> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    // Merge with existing params if any
    if (options?.params) {
      options.params.keys().forEach(key => {
        const values = options.params!.getAll(key);
        if (values) {
          values.forEach(value => {
            params = params.append(key, value);
          });
        }
      });
    }

    const requestOptions = {
      ...options,
      params
    };

    return this.get<PaginatedResponse<T>>(url, requestOptions);
  }

  /**
   * Uploads file
   */
  uploadFile<T>(
    url: string, 
    file: File, 
    fieldName: string = 'file',
    additionalData?: Record<string, string>
  ): Observable<T> {
    const formData = new FormData();
    formData.append(fieldName, file);

    if (additionalData) {
      Object.keys(additionalData).forEach(key => {
        formData.append(key, additionalData[key]);
      });
    }

    return this.post<T>(url, formData, {
      skipContentTypeHeader: true // Let browser set multipart boundary
    });
  }

  /**
   * Downloads file
   */
  downloadFile(url: string, filename?: string): Observable<Blob> {
    return this.http.get(url, { 
      responseType: 'blob',
      observe: 'response'
    }).pipe(
      map(response => {
        // If filename not provided, try to extract from headers
        if (!filename) {
          const contentDisposition = response.headers.get('content-disposition');
          if (contentDisposition) {
            const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
            filename = filenameMatch ? filenameMatch[1] : 'download';
          }
        }

        // Create download link
        const blob = response.body!;
        const downloadUrl = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = filename || 'download';
        link.click();
        window.URL.revokeObjectURL(downloadUrl);

        return blob;
      }),
      catchError(error => this.handleError(error, 'GET', url))
    );
  }

  /**
   * Executes HTTP request with common functionality
   */
  private executeRequest<T>(
    method: string,
    url: string, 
    body: any,
    options?: HttpRequestOptions
  ): Observable<T> {
    const startTime = Date.now();
    const correlationId = this.generateCorrelationId();

    // Build request options
    const requestOptions = this.buildRequestOptions(options, correlationId);
    
    // Log request
    this.logRequest(method, url, correlationId, body);

    // Execute request
    let request$: Observable<T>;

    switch (method) {
      case 'GET':
        request$ = this.http.get<T>(url, requestOptions) as Observable<T>;
        break;
      case 'POST':
        request$ = this.http.post<T>(url, body, requestOptions) as Observable<T>;
        break;
      case 'PUT':
        request$ = this.http.put<T>(url, body, requestOptions) as Observable<T>;
        break;
      case 'PATCH':
        request$ = this.http.patch<T>(url, body, requestOptions) as Observable<T>;
        break;
      case 'DELETE':
        request$ = this.http.delete<T>(url, requestOptions) as Observable<T>;
        break;
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }

    return request$.pipe(
      timeout(options?.timeout || this.defaultTimeout),
      retry({
        count: options?.retryAttempts ?? this.maxRetryAttempts,
        delay: (error, retryCount) => {
          if (this.shouldRetry(error)) {
            const delay = (options?.retryDelay ?? this.retryDelay) * Math.pow(2, retryCount - 1);
            this.logger.warn(`Retrying request (${retryCount}/${this.maxRetryAttempts}) after ${delay}ms`, {
              method,
              url,
              correlationId,
              error: error.message
            });
            return timer(delay);
          }
          return throwError(() => error);
        }
      }),
      map(response => this.processResponse<T>(response, options)),
      catchError(error => this.handleError(error, method, url, correlationId)),
      finalize(() => {
        const duration = Date.now() - startTime;
        this.logResponse(method, url, correlationId, duration);
      })
    );
  }

  /**
   * Builds request options
   */
  private buildRequestOptions(
    options?: HttpRequestOptions,
    correlationId?: string
  ): any {
    let headers = new HttpHeaders();

    // Set content type if not explicitly skipped
    if (!options?.skipContentTypeHeader) {
      headers = headers.set('Content-Type', 'application/json');
    }

    // Add correlation ID
    if (correlationId) {
      headers = headers.set('X-Correlation-ID', correlationId);
    }

    // Add custom headers
    if (options?.headers) {
      Object.keys(options.headers).forEach(key => {
        headers = headers.set(key, options.headers![key]);
      });
    }

    return {
      headers,
      params: options?.params,
      responseType: options?.responseType || 'json',
      observe: 'body' as const
    };
  }

  /**
   * Processes successful response
   */
  private processResponse<T>(response: any, options?: HttpRequestOptions): T {
    // If expecting raw response, return as-is
    if (options?.expectRawResponse) {
      return response;
    }

    // If response is wrapped in ApiResponse format, unwrap it
    if (response && typeof response === 'object' && 'data' in response && 'success' in response) {
      const apiResponse = response as ApiResponse<T>;
      if (!apiResponse.success) {
        throw new ValidationError(apiResponse.message || 'API request failed');
      }
      return apiResponse.data;
    }

    return response;
  }

  /**
   * Handles HTTP errors
   */
  private handleError(
    error: any, 
    method: string, 
    url: string, 
    correlationId?: string
  ): Observable<never> {
    this.logError(method, url, error, correlationId);

    if (error.name === 'TimeoutError') {
      return throwError(() => new TimeoutError(`${method} ${url}`, this.defaultTimeout));
    }

    if (error instanceof HttpErrorResponse) {
      return throwError(() => this.mapHttpError(error));
    }

    if (error.error instanceof ProgressEvent) {
      return throwError(() => new NetworkError('Network connection failed'));
    }

    return throwError(() => new ServerError('Request failed', error));
  }

  /**
   * Maps HTTP error to application error
   */
  private mapHttpError(httpError: HttpErrorResponse): Error {
    switch (httpError.status) {
      case 400:
        return new ValidationError(this.extractErrorMessage(httpError));
      case 401:
        return new UnauthorizedError(this.extractErrorMessage(httpError));
      case 403:
        return new ForbiddenError(this.extractErrorMessage(httpError));
      case 404:
        return new NotFoundError('Resource', httpError.url || '');
      case 0:
        return new NetworkError('Network connection failed');
      default:
        return new ServerError(this.extractErrorMessage(httpError) || 'Server error');
    }
  }

  /**
   * Extracts error message from HTTP response
   */
  private extractErrorMessage(httpError: HttpErrorResponse): string {
    if (typeof httpError.error === 'string') {
      return httpError.error;
    }
    
    if (httpError.error?.message) {
      return httpError.error.message;
    }
    
    return httpError.message || 'An error occurred';
  }

  /**
   * Determines if request should be retried
   */
  private shouldRetry(error: any): boolean {
    // Don't retry client errors (4xx) except for timeout and rate limit
    if (error instanceof HttpErrorResponse) {
      return error.status === 0 || // Network error
             error.status === 408 || // Timeout
             error.status === 429 || // Rate limit
             error.status >= 500;    // Server error
    }

    // Retry timeout errors
    return error.name === 'TimeoutError';
  }

  /**
   * Generates correlation ID for request tracking
   */
  private generateCorrelationId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Logs request details
   */
  private logRequest(method: string, url: string, correlationId: string, body?: any): void {
    this.logger.debug(`HTTP ${method} ${url}`, {
      correlationId,
      method,
      url,
      hasBody: !!body
    });
  }

  /**
   * Logs response details
   */
  private logResponse(method: string, url: string, correlationId: string, duration: number): void {
    this.logger.debug(`HTTP ${method} ${url} completed in ${duration}ms`, {
      correlationId,
      method,
      url,
      duration
    });
  }

  /**
   * Logs error details
   */
  private logError(method: string, url: string, error: any, correlationId?: string): void {
    this.logger.error(`HTTP ${method} ${url} failed`, error, {
      correlationId,
      method,
      url,
      error: error.message,
      status: error.status
    });
  }
}

/**
 * HTTP request options interface
 */
export interface HttpRequestOptions {
  headers?: Record<string, string>;
  params?: HttpParams;
  timeout?: number;
  retryAttempts?: number;
  retryDelay?: number;
  skipContentTypeHeader?: boolean;
  expectRawResponse?: boolean;
  responseType?: 'json' | 'text' | 'blob' | 'arraybuffer';
}