// Auth types
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username?: string;
  email?: string;
  roles?: string[];
}

export interface User {
  username: string;
  email?: string;
  roles?: string[];
}

// Company types
export interface CompanyDto {
  id: number;
  name: string;
  billingLimit?: number;
  workerCount: number;
}

export interface CreateCompanyDto {
  name: string;
  billingLimit?: number;
}

export interface UpdateCompanyDto {
  name: string;
  billingLimit?: number;
}

// Worker types
export interface WorkerDto {
  id: number;
  name: string;
  email: string;
  billingLimit?: number;
  companyId: number;
  companyName: string;
  workerClassId?: number;
  workerClassName?: string;
  // Effective limit fields (populated from breakdown API)
  effectiveLimit?: number;
  effectiveLimitScope?: 'Class' | 'Worker' | 'Company';
  effectiveLimitSource?: string;
  priorityExplanation?: string;
  workerIndividualLimit?: number | null;
  workerClassLimit?: number | null;
  companyLimit?: number;
}

// Worker Limit Breakdown - from /api/Limit/workers/all/breakdown
export interface WorkerLimitBreakdown {
  workerId: number;
  workerName: string;
  workerEmail: string;
  workerIndividualLimit: number | null;
  workerClassLimit: number | null;
  workerClassName: string | null;
  companyLimit: number;
  companyName: string;
  effectiveLimit: number;
  effectiveLimitScope: 'Class' | 'Worker' | 'Company';
  effectiveLimitSource: string;
  priorityExplanation: string;
}

export interface CreateWorkerDto {
  name: string;
  email: string;
  billingLimit?: number;
  companyId: number;
  workerClassId?: number;
}

export interface UpdateWorkerDto {
  name: string;
  email: string;
  billingLimit?: number;
  companyId: number;
  workerClassId?: number;
}

// Worker class types
export interface WorkerClassDto {
  id: number;
  name: string;
  billingLimit?: number;
  workerCount: number;
}

export interface CreateWorkerClassDto {
  name: string;
  billingLimit?: number;
}

export interface UpdateWorkerClassDto {
  name: string;
  billingLimit?: number;
}

// Limit types
export interface LimitResult {
  scope: 'Class' | 'Worker' | 'Company';
  billingLimit: number;
  identifier: string;
}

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

export interface LimitDto {
  id?: number;
  companyId: number;
  monthlyLimit: number;
  currentUsage: number;
  companyName?: string;
}

// Limit Validation Result
export interface LimitValidationResult {
  isValid: boolean;
  message: string;
  effectiveLimit: number | null;
  proposedAmount: number;
  excessAmount: number;
}

// Priority System Documentation
export interface PriorityTier {
  priority: number;
  name: string;
  icon: string;
  description: string;
  useCase: string;
  example: string;
}

export interface PrioritySystemExample {
  worker: string;
  workerIndividualLimit: number;
  workerClass: string;
  workerClassLimit: number;
  company: string;
  companyLimit: number;
  result: {
    effectiveLimit: number;
    reason: string;
    scope: string;
  };
}

export interface PrioritySystemDoc {
  title: string;
  description: string;
  tiers: PriorityTier[];
  exampleScenario: PrioritySystemExample;
}

// Pagination types
export interface PaginatedResult<T> {
  data: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Legacy data types
export interface LegacyCompanyDto {
  customerID: number;
  customerName: string;
  customerType: number; // 0 = Individual, 1 = Company
  notes: string | null;
}

export interface LegacyWorkerDto {
  personID: number;
  customerID: number;
  fullName: string;
  personEmail: string | null;
  personBillingEmail: string | null;
  personBalance: number;
  isBlocked: boolean;
}

// Sync result types
export interface SyncResult {
  companiesCreated: number;
  companiesUpdated: number;
  workersCreated: number;
  workersUpdated: number;
}