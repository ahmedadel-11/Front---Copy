import { Observable } from 'rxjs';
import { ISearchableRepository } from '../../core/abstractions/repository.interface';
import { Company, CompanyDto, CreateCompanyDto, UpdateCompanyDto } from '../entities/company.entity';

/**
 * Company repository interface
 * Defines contract for company data access operations
 */
export interface ICompanyRepository extends ISearchableRepository<Company, number, CompanySearchCriteria> {
  
  /**
   * Gets companies with their worker counts
   */
  getCompaniesWithWorkerCounts(): Observable<Company[]>;

  /**
   * Gets companies by billing limit range
   */
  getCompaniesByBillingLimitRange(min: number, max: number): Observable<Company[]>;

  /**
   * Gets companies that have billing limits set
   */
  getCompaniesWithBillingLimits(): Observable<Company[]>;

  /**
   * Gets companies without billing limits
   */
  getCompaniesWithoutBillingLimits(): Observable<Company[]>;

  /**
   * Checks if company name is unique
   */
  isCompanyNameUnique(name: string, excludeId?: number): Observable<boolean>;

  /**
   * Gets company by exact name match
   */
  getByName(name: string): Observable<Company | null>;

  /**
   * Bulk creates companies
   */
  bulkCreate(companies: CreateCompanyDto[]): Observable<Company[]>;

  /**
   * Gets companies statistics
   */
  getStatistics(): Observable<CompanyStatistics>;
}

/**
 * Company search criteria interface
 */
export interface CompanySearchCriteria {
  name?: string;
  hasBillingLimit?: boolean;
  minBillingLimit?: number;
  maxBillingLimit?: number;
  minWorkerCount?: number;
  maxWorkerCount?: number;
  sortBy?: 'name' | 'billingLimit' | 'workerCount' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

/**
 * Company statistics interface
 */
export interface CompanyStatistics {
  totalCompanies: number;
  companiesWithLimits: number;
  companiesWithoutLimits: number;
  averageBillingLimit: number;
  totalWorkers: number;
  averageWorkersPerCompany: number;
}