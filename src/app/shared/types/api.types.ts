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