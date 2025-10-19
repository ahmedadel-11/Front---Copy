import { BaseEntity } from '../../core/abstractions/base-entity.interface';

/**
 * Worker domain entity
 * Represents a worker in the billing system
 */
export class Worker implements BaseEntity {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly email: string,
    public readonly companyId: number,
    public readonly companyName: string,
    public readonly billingLimit?: number,
    public readonly workerClassId?: number,
    public readonly workerClassName?: string,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date
  ) {
    this.validateWorker();
  }

  /**
   * Validates worker business rules
   */
  private validateWorker(): void {
    if (!this.name || this.name.trim().length === 0) {
      throw new Error('Worker name is required');
    }

    if (!this.email || !this.isValidEmail(this.email)) {
      throw new Error('Valid email address is required');
    }

    if (this.companyId <= 0) {
      throw new Error('Valid company ID is required');
    }

    if (this.billingLimit !== undefined && this.billingLimit < 0) {
      throw new Error('Billing limit cannot be negative');
    }

    if (this.workerClassId !== undefined && this.workerClassId <= 0) {
      throw new Error('Worker class ID must be positive when provided');
    }
  }

  /**
   * Validates email format
   */
  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Checks if worker has individual billing limit
   */
  public hasIndividualBillingLimit(): boolean {
    return this.billingLimit !== undefined && this.billingLimit > 0;
  }

  /**
   * Checks if worker is assigned to a class
   */
  public hasWorkerClass(): boolean {
    return this.workerClassId !== undefined && this.workerClassId > 0;
  }

  /**
   * Gets formatted billing limit display
   */
  public getFormattedBillingLimit(): string {
    return this.hasIndividualBillingLimit() 
      ? `$${this.billingLimit!.toLocaleString()}` 
      : 'No individual limit';
  }

  /**
   * Gets worker's full display name with email
   */
  public getDisplayName(): string {
    return `${this.name} (${this.email})`;
  }

  /**
   * Creates a copy of the worker with updated properties
   */
  public update(updates: Partial<Pick<Worker, 'name' | 'email' | 'billingLimit' | 'workerClassId'>>): Worker {
    return new Worker(
      this.id,
      updates.name ?? this.name,
      updates.email ?? this.email,
      this.companyId,
      this.companyName,
      updates.billingLimit ?? this.billingLimit,
      updates.workerClassId ?? this.workerClassId,
      this.workerClassName,
      this.createdAt,
      new Date()
    );
  }

  /**
   * Converts entity to DTO for API transmission
   */
  public toDto(): WorkerDto {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      companyId: this.companyId,
      companyName: this.companyName,
      billingLimit: this.billingLimit,
      workerClassId: this.workerClassId,
      workerClassName: this.workerClassName
    };
  }

  /**
   * Creates entity from DTO
   */
  public static fromDto(dto: WorkerDto): Worker {
    return new Worker(
      dto.id,
      dto.name,
      dto.email,
      dto.companyId,
      dto.companyName,
      dto.billingLimit,
      dto.workerClassId,
      dto.workerClassName
    );
  }
}

/**
 * Worker DTO interface for API communication
 */
export interface WorkerDto {
  id: number;
  name: string;
  email: string;
  companyId: number;
  companyName: string;
  billingLimit?: number;
  workerClassId?: number;
  workerClassName?: string;
}

/**
 * Create worker DTO interface
 */
export interface CreateWorkerDto {
  name: string;
  email: string;
  companyId: number;
  billingLimit?: number;
  workerClassId?: number;
}

/**
 * Update worker DTO interface
 */
export interface UpdateWorkerDto {
  name: string;
  email: string;
  companyId: number;
  billingLimit?: number;
  workerClassId?: number;
}