import { Observable } from 'rxjs';
import { ISearchableRepository } from '../../core/abstractions/repository.interface';
import { Worker, WorkerDto, CreateWorkerDto, UpdateWorkerDto } from '../entities/worker.entity';

/**
 * Worker repository interface
 * Defines contract for worker data access operations
 */
export interface IWorkerRepository extends ISearchableRepository<Worker, number, WorkerSearchCriteria> {
  
  /**
   * Gets workers by company ID
   */
  getByCompanyId(companyId: number): Observable<Worker[]>;

  /**
   * Gets worker by email address
   */
  getByEmail(email: string): Observable<Worker | null>;

  /**
   * Gets workers by worker class ID
   */
  getByWorkerClassId(workerClassId: number): Observable<Worker[]>;

  /**
   * Gets workers with individual billing limits
   */
  getWorkersWithIndividualLimits(): Observable<Worker[]>;

  /**
   * Gets workers without worker class assignment
   */
  getWorkersWithoutClass(): Observable<Worker[]>;

  /**
   * Gets workers by billing limit range
   */
  getWorkersByBillingLimitRange(min: number, max: number): Observable<Worker[]>;

  /**
   * Checks if email is unique
   */
  isEmailUnique(email: string, excludeId?: number): Observable<boolean>;

  /**
   * Gets workers with effective billing limits
   */
  getWorkersWithEffectiveLimits(companyId?: number): Observable<WorkerWithEffectiveLimit[]>;

  /**
   * Bulk creates workers
   */
  bulkCreate(workers: CreateWorkerDto[]): Observable<Worker[]>;

  /**
   * Bulk updates workers
   */
  bulkUpdate(updates: BulkWorkerUpdate[]): Observable<Worker[]>;

  /**
   * Gets worker statistics
   */
  getStatistics(): Observable<WorkerStatistics>;
}

/**
 * Worker search criteria interface
 */
export interface WorkerSearchCriteria {
  name?: string;
  email?: string;
  companyId?: number;
  companyName?: string;
  workerClassId?: number;
  workerClassName?: string;
  hasIndividualLimit?: boolean;
  hasWorkerClass?: boolean;
  minBillingLimit?: number;
  maxBillingLimit?: number;
  sortBy?: 'name' | 'email' | 'companyName' | 'workerClassName' | 'billingLimit' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

/**
 * Worker with effective limit interface
 */
export interface WorkerWithEffectiveLimit {
  worker: Worker;
  effectiveLimit: number;
  limitSource: 'individual' | 'class' | 'company';
  limitSourceName: string;
}

/**
 * Bulk worker update interface
 */
export interface BulkWorkerUpdate {
  id: number;
  updates: Partial<UpdateWorkerDto>;
}

/**
 * Worker statistics interface
 */
export interface WorkerStatistics {
  totalWorkers: number;
  workersWithIndividualLimits: number;
  workersWithoutClass: number;
  workersByCompany: Array<{ companyName: string; count: number }>;
  workersByClass: Array<{ className: string; count: number }>;
  averageIndividualLimit: number;
}