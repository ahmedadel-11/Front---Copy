import { InjectionToken } from '@angular/core';

/**
 * Logger interface for dependency injection
 * Follows Interface Segregation Principle
 */
export interface ILogger {
  debug(message: string, ...args: any[]): void;
  info(message: string, ...args: any[]): void;
  warn(message: string, ...args: any[]): void;
  error(message: string, error?: Error, ...args: any[]): void;
}

/**
 * Injection token for ILogger
 */
export const LOGGER_SERVICE_TOKEN = new InjectionToken<ILogger>('LoggerService');

/**
 * Log levels enumeration
 */
export enum LogLevel {
  Debug = 0,
  Info = 1,
  Warn = 2,
  Error = 3,
  None = 4
}

/**
 * Log entry interface
 */
export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: Date;
  category?: string;
  userId?: string;
  sessionId?: string;
  data?: any;
  error?: Error;
}