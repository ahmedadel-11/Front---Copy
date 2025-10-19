import { Observable } from 'rxjs';
import { InjectionToken } from '@angular/core';

/**
 * HTTP client abstraction interface
 * Follows Dependency Inversion Principle
 */
export interface IHttpClient {
  get<T>(url: string, options?: any): Observable<T>;
  post<T>(url: string, body: any, options?: any): Observable<T>;
  put<T>(url: string, body: any, options?: any): Observable<T>;
  patch<T>(url: string, body: any, options?: any): Observable<T>;
  delete<T>(url: string, options?: any): Observable<T>;
}

/**
 * Injection token for IHttpClient
 */
export const HTTP_CLIENT_TOKEN = new InjectionToken<IHttpClient>('HttpClient');

/**
 * API response wrapper interface
 */
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  errors?: string[];
  timestamp: Date;
}

/**
 * Paginated response interface
 */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * HTTP error response interface
 */
export interface HttpErrorResponse {
  status: number;
  statusText: string;
  message: string;
  errors?: Record<string, string[]>;
  timestamp: Date;
}