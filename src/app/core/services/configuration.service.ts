import { Injectable, Inject } from '@angular/core';
import { IConfigurationService, AppConfig } from '../abstractions/configuration.interface';
import { ILogger, LOGGER_SERVICE_TOKEN } from '../abstractions/logger.interface';
import { environment } from '../../../environments/environment';

/**
 * Configuration service implementation
 * Provides centralized configuration management
 */
@Injectable({
  providedIn: 'root'
})
export class ConfigurationService implements IConfigurationService {
  private readonly config: Map<string, any> = new Map();
  private readonly appConfig: AppConfig;

  constructor(
    @Inject(LOGGER_SERVICE_TOKEN) private logger: ILogger
  ) {
    this.appConfig = this.loadDefaultConfiguration();
    this.initializeConfiguration();
    this.logger.info('Configuration service initialized with environment:', environment.production ? 'production' : 'development');
  }

  /**
   * Gets configuration value by key
   */
  public get<T>(key: string): T {
    const value = this.config.get(key);
    if (value === undefined) {
      this.logger.warn(`Configuration key '${key}' not found`);
      return undefined as T;
    }
    return value as T;
  }

  /**
   * Gets configuration value with default fallback
   */
  public getWithDefault<T>(key: string, defaultValue: T): T {
    const value = this.config.get(key);
    return value !== undefined ? (value as T) : defaultValue;
  }

  /**
   * Sets configuration value
   */
  public set<T>(key: string, value: T): void {
    this.config.set(key, value);
  }

  /**
   * Checks if configuration key exists
   */
  public has(key: string): boolean {
    return this.config.has(key);
  }

  /**
   * Removes configuration key
   */
  public remove(key: string): void {
    this.config.delete(key);
  }

  /**
   * Gets the full application configuration
   */
  public getAppConfig(): AppConfig {
    return { ...this.appConfig };
  }

  /**
   * Gets API configuration
   */
  public getApiConfig() {
    return this.appConfig.api;
  }

  /**
   * Gets feature flags
   */
  public getFeatureFlags() {
    return this.appConfig.features;
  }

  /**
   * Gets UI configuration
   */
  public getUiConfig() {
    return this.appConfig.ui;
  }

  /**
   * Loads default configuration from environment and constants
   */
  private loadDefaultConfiguration(): AppConfig {
    return {
      api: {
        baseUrl: environment.apiUrl,
        timeout: 30000,
        retryAttempts: 3,
        retryDelay: 1000,
        endpoints: {
          auth: '/api/auth',
          companies: '/api/companies',
          workers: '/api/workers',
          workerClasses: '/api/workerclasses',
          limits: '/api/limit',
          limitResolution: '/api/limit'
        }
      },
      logging: {
        level: environment.production ? 'WARN' : 'DEBUG',
        console: true,
        remote: environment.production,
        remoteUrl: environment.production ? `${environment.apiUrl}/api/logs` : undefined
      },
      features: {
        enableAdvancedSearch: true,
        enableRealTimeUpdates: false,
        enableAnalytics: environment.production,
        enableDarkMode: true
      },
      ui: {
        theme: 'default',
        language: 'en',
        dateFormat: 'MM/dd/yyyy',
        currencyFormat: 'USD',
        pageSize: 10
      }
    };
  }

  /**
   * Initializes configuration by flattening the config object
   */
  private initializeConfiguration(): void {
    this.flattenObject(this.appConfig, '');
  }

  /**
   * Flattens nested configuration object for easy access
   */
  private flattenObject(obj: any, prefix: string): void {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;
        const value = obj[key];

        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          this.flattenObject(value, fullKey);
        } else {
          this.config.set(fullKey, value);
        }
      }
    }
  }
}