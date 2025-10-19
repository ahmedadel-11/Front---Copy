import { InjectionToken } from '@angular/core';

/**
 * Configuration service interface
 * Follows Single Responsibility Principle
 */
export interface IConfigurationService {
  get<T>(key: string): T;
  set<T>(key: string, value: T): void;
  has(key: string): boolean;
  remove(key: string): void;
}

/**
 * Injection token for IConfigurationService
 */
export const CONFIGURATION_SERVICE_TOKEN = new InjectionToken<IConfigurationService>('ConfigurationService');

/**
 * Application configuration interface
 */
export interface AppConfig {
  api: ApiConfig;
  logging: LoggingConfig;
  features: FeatureFlags;
  ui: UiConfig;
}

/**
 * API configuration interface
 */
export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retryAttempts: number;
  retryDelay: number;
  endpoints: ApiEndpoints;
}

/**
 * API endpoints configuration
 */
export interface ApiEndpoints {
  auth: string;
  companies: string;
  workers: string;
  workerClasses: string;
  limits: string;
  limitResolution: string;
}

/**
 * Logging configuration interface
 */
export interface LoggingConfig {
  level: string;
  console: boolean;
  remote: boolean;
  remoteUrl?: string;
}

/**
 * Feature flags interface
 */
export interface FeatureFlags {
  enableAdvancedSearch: boolean;
  enableRealTimeUpdates: boolean;
  enableAnalytics: boolean;
  enableDarkMode: boolean;
}

/**
 * UI configuration interface
 */
export interface UiConfig {
  theme: string;
  language: string;
  dateFormat: string;
  currencyFormat: string;
  pageSize: number;
}