import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { IHttpClient, HTTP_CLIENT_TOKEN } from '../../core/abstractions/http-client.interface';
import { ILogger, LOGGER_SERVICE_TOKEN } from '../../core/abstractions/logger.interface';
import { IConfigurationService, CONFIGURATION_SERVICE_TOKEN } from '../../core/abstractions/configuration.interface';
import { 
  WorkerLimitBreakdown, 
  LimitValidationResult, 
  PrioritySystemDoc 
} from '../../shared/types/api.types';

/**
 * Limit result interface for API responses
 */
export interface LimitResult {
  scope: 'Class' | 'Worker' | 'Company';
  billingLimit: number;
  identifier: string;
}

/**
 * Effective limit details interface
 */
export interface EffectiveLimitDetails {
  workerId: number;
  workerName: string;
  workerEmail: string;
  workerIndividualLimit: number | null;
  workerClassLimit: number | null;
  companyLimit: number;
  effectiveLimit: number;
  effectiveLimitScope: 'Class' | 'Worker' | 'Company';
  effectiveLimitSource: string;
}

/**
 * Professional limit service
 * Handles billing limit resolution with 3-tier priority system
 */
@Injectable({
  providedIn: 'root'
})
export class LimitService {
  private readonly apiUrl: string;

  constructor(
    @Inject(HTTP_CLIENT_TOKEN) private httpClient: IHttpClient,
    @Inject(LOGGER_SERVICE_TOKEN) private logger: ILogger,
    @Inject(CONFIGURATION_SERVICE_TOKEN) private config: IConfigurationService
  ) {
    this.apiUrl = `${this.config.get<string>('api.baseUrl')}/api/Limit`;
    this.logger.info('LimitService initialized');
  }

  /**
   * Gets limit by company ID
   */
  getLimitByCompanyId(id: number): Observable<LimitResult> {
    this.logger.debug(`Getting limit for company ID: ${id}`);
    return this.httpClient.get<LimitResult>(`${this.apiUrl}/company/id/${id}`);
  }

  /**
   * Gets limit by company name
   */
  getLimitByCompanyName(name: string): Observable<LimitResult> {
    this.logger.debug(`Getting limit for company name: ${name}`);
    const encodedName = encodeURIComponent(name);
    return this.httpClient.get<LimitResult>(`${this.apiUrl}/company/name/${encodedName}`);
  }

  /**
   * Gets effective limit by worker ID
   */
  getEffectiveLimitByWorkerId(id: number): Observable<LimitResult> {
    this.logger.debug(`Getting effective limit for worker ID: ${id}`);
    return this.httpClient.get<LimitResult>(`${this.apiUrl}/worker/id/${id}`);
  }

  /**
   * Gets effective limit by worker email
   */
  getEffectiveLimitByWorkerEmail(email: string): Observable<LimitResult> {
    this.logger.debug(`Getting effective limit for worker email: ${email}`);
    const encodedEmail = encodeURIComponent(email);
    return this.httpClient.get<LimitResult>(`${this.apiUrl}/worker/email/${encodedEmail}`);
  }

  /**
   * Gets detailed effective limit information
   */
  getEffectiveLimitDetails(workerId: number): Observable<EffectiveLimitDetails> {
    this.logger.debug(`Getting effective limit details for worker ID: ${workerId}`);
    return this.httpClient.get<EffectiveLimitDetails>(`${this.apiUrl}/worker/${workerId}/details`);
  }

  /**
   * Validates if a billing amount is within limits
   */
  validateBillingAmount(workerId: number, amount: number): Observable<boolean> {
    this.logger.debug(`Validating billing amount ${amount} for worker ID: ${workerId}`);
    return this.getEffectiveLimitByWorkerId(workerId).pipe(
      map(limitResult => {
        const isValid = amount <= limitResult.billingLimit;
        this.logger.info(`Billing validation result: ${isValid}`, {
          workerId,
          amount,
          limit: limitResult.billingLimit,
          scope: limitResult.scope
        });
        return isValid;
      })
    );
  }

  /**
   * Gets remaining limit for a worker
   */
  getRemainingLimit(workerId: number, currentUsage: number): Observable<number> {
    this.logger.debug(`Getting remaining limit for worker ID: ${workerId}`);
    return this.getEffectiveLimitByWorkerId(workerId).pipe(
      map(limitResult => {
        const remaining = Math.max(0, limitResult.billingLimit - currentUsage);
        this.logger.debug(`Remaining limit calculated: ${remaining}`, {
          workerId,
          limit: limitResult.billingLimit,
          currentUsage,
          remaining
        });
        return remaining;
      })
    );
  }

  /**
   * Gets all workers exceeding their limits
   */
  getWorkersExceedingLimits(): Observable<EffectiveLimitDetails[]> {
    this.logger.debug('Getting workers exceeding their limits');
    return this.httpClient.get<EffectiveLimitDetails[]>(`${this.apiUrl}/workers/exceeding-limits`);
  }

  /**
   * Gets all workers with their limit breakdown
   * This is more efficient than calling getEffectiveLimitByWorkerId for each worker
   */
  getAllWorkersBreakdown(): Observable<WorkerLimitBreakdown[]> {
    this.logger.debug('Getting all workers limit breakdown');
    return this.httpClient.get<WorkerLimitBreakdown[]>(`${this.apiUrl}/workers/all/breakdown`);
  }

  /**
   * Gets limit breakdown for a specific worker by ID
   */
  getWorkerBreakdownById(workerId: number): Observable<WorkerLimitBreakdown> {
    this.logger.debug(`Getting limit breakdown for worker ID: ${workerId}`);
    return this.httpClient.get<WorkerLimitBreakdown>(`${this.apiUrl}/worker/id/${workerId}/breakdown`);
  }

  /**
   * Gets limit breakdown for a specific worker by email
   */
  getWorkerBreakdownByEmail(email: string): Observable<WorkerLimitBreakdown> {
    this.logger.debug(`Getting limit breakdown for worker email: ${email}`);
    const encodedEmail = encodeURIComponent(email);
    return this.httpClient.get<WorkerLimitBreakdown>(`${this.apiUrl}/worker/email/${encodedEmail}/breakdown`);
  }

  /**
   * Validates if a proposed billing amount is within worker's effective limit
   */
  validateBillingAmountForWorker(workerId: number, amount: number): Observable<LimitValidationResult> {
    this.logger.debug(`Validating billing amount ${amount} for worker ID: ${workerId}`);
    return this.httpClient.post<LimitValidationResult>(
      `${this.apiUrl}/worker/id/${workerId}/validate`,
      amount
    );
  }

  /**
   * Gets the 3-tier priority system documentation
   */
  getPrioritySystemDocumentation(): Observable<PrioritySystemDoc> {
    this.logger.debug('Getting priority system documentation');
    return this.httpClient.get<PrioritySystemDoc>(`${this.apiUrl}/priority-system`);
  }

  /**
   * Gets all limits for dashboard statistics
   */
  getAllLimits(): Observable<LimitResult[]> {
    this.logger.debug('Getting all limits for dashboard');
    return this.httpClient.get<LimitResult[]>(`${this.apiUrl}/all`);
  }

  /**
   * Gets limit utilization percentage for a worker
   */
  getLimitUtilization(workerId: number, currentUsage: number): Observable<number> {
    this.logger.debug(`Getting limit utilization for worker ID: ${workerId}`);
    return this.getEffectiveLimitByWorkerId(workerId).pipe(
      map(limitResult => {
        const utilization = limitResult.billingLimit > 0 
          ? (currentUsage / limitResult.billingLimit) * 100 
          : 0;
        
        this.logger.debug(`Limit utilization calculated: ${utilization}%`, {
          workerId,
          limit: limitResult.billingLimit,
          currentUsage,
          utilization
        });
        
        return Math.min(100, Math.max(0, utilization));
      })
    );
  }
}