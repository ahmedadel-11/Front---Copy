import { Injectable } from '@angular/core';
import { ILogger, LogLevel, LogEntry } from '../abstractions/logger.interface';

/**
 * Console logger implementation
 * Implements ILogger interface for dependency injection
 */
@Injectable({
  providedIn: 'root'
})
export class ConsoleLoggerService implements ILogger {
  private readonly logLevel: LogLevel;

  constructor() {
    // Get log level from environment or default to Info
    this.logLevel = this.getLogLevelFromEnvironment();
  }

  /**
   * Logs debug message
   */
  public debug(message: string, ...args: any[]): void {
    if (this.shouldLog(LogLevel.Debug)) {
      const entry = this.createLogEntry(LogLevel.Debug, message, args);
      console.debug(this.formatMessage(entry), ...args);
    }
  }

  /**
   * Logs info message
   */
  public info(message: string, ...args: any[]): void {
    if (this.shouldLog(LogLevel.Info)) {
      const entry = this.createLogEntry(LogLevel.Info, message, args);
      console.info(this.formatMessage(entry), ...args);
    }
  }

  /**
   * Logs warning message
   */
  public warn(message: string, ...args: any[]): void {
    if (this.shouldLog(LogLevel.Warn)) {
      const entry = this.createLogEntry(LogLevel.Warn, message, args);
      console.warn(this.formatMessage(entry), ...args);
    }
  }

  /**
   * Logs error message
   */
  public error(message: string, error?: Error, ...args: any[]): void {
    if (this.shouldLog(LogLevel.Error)) {
      const entry = this.createLogEntry(LogLevel.Error, message, args, error);
      console.error(this.formatMessage(entry), error, ...args);
    }
  }

  /**
   * Determines if message should be logged based on level
   */
  private shouldLog(level: LogLevel): boolean {
    return level >= this.logLevel;
  }

  /**
   * Creates log entry object
   */
  private createLogEntry(
    level: LogLevel, 
    message: string, 
    data?: any[], 
    error?: Error
  ): LogEntry {
    return {
      level,
      message,
      timestamp: new Date(),
      category: this.getCallerInfo(),
      data,
      error
    };
  }

  /**
   * Formats log message for console output
   */
  private formatMessage(entry: LogEntry): string {
    const timestamp = entry.timestamp.toISOString();
    const level = LogLevel[entry.level].toUpperCase();
    const category = entry.category ? `[${entry.category}]` : '';
    
    return `${timestamp} ${level} ${category} ${entry.message}`;
  }

  /**
   * Gets caller information from stack trace
   */
  private getCallerInfo(): string {
    try {
      const stack = new Error().stack;
      if (stack) {
        const lines = stack.split('\n');
        // Skip the first few lines (Error, this method, logger methods)
        const callerLine = lines[4] || lines[3] || '';
        const match = callerLine.match(/at (.+) \(/);
        return match ? match[1] : 'Unknown';
      }
    } catch {
      // Ignore errors in getting caller info
    }
    return 'Unknown';
  }

  /**
   * Gets log level from environment or configuration
   */
  private getLogLevelFromEnvironment(): LogLevel {
    // In a real application, this would come from configuration service
    const logLevelString = 'INFO'; // Could be from environment variable
    
    switch (logLevelString.toUpperCase()) {
      case 'DEBUG':
        return LogLevel.Debug;
      case 'INFO':
        return LogLevel.Info;
      case 'WARN':
        return LogLevel.Warn;
      case 'ERROR':
        return LogLevel.Error;
      case 'NONE':
        return LogLevel.None;
      default:
        return LogLevel.Info;
    }
  }
}