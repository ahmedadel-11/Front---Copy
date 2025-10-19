import { BaseEntity } from '../../core/abstractions/base-entity.interface';

/**
 * WorkerClass domain entity
 * Represents a classification category for workers
 */
export class WorkerClass implements BaseEntity {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly billingLimit?: number,
    public readonly workerCount: number = 0,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date
  ) {
    this.validateWorkerClass();
  }

  /**
   * Validates worker class business rules
   */
  private validateWorkerClass(): void {
    if (!this.name || this.name.trim().length === 0) {
      throw new Error('Worker class name is required');
    }

    if (this.name.trim().length < 2) {
      throw new Error('Worker class name must be at least 2 characters long');
    }

    if (this.billingLimit !== undefined && this.billingLimit < 0) {
      throw new Error('Billing limit cannot be negative');
    }

    if (this.workerCount < 0) {
      throw new Error('Worker count cannot be negative');
    }
  }

  /**
   * Checks if worker class has billing limit set
   */
  public hasBillingLimit(): boolean {
    return this.billingLimit !== undefined && this.billingLimit > 0;
  }

  /**
   * Gets formatted billing limit display
   */
  public getFormattedBillingLimit(): string {
    return this.hasBillingLimit() 
      ? `$${this.billingLimit!.toLocaleString()}` 
      : 'No class limit';
  }

  /**
   * Checks if worker class has assigned workers
   */
  public hasWorkers(): boolean {
    return this.workerCount > 0;
  }

  /**
   * Gets display summary
   */
  public getSummary(): string {
    const limitText = this.hasBillingLimit() 
      ? `Limit: ${this.getFormattedBillingLimit()}` 
      : 'No limit';
    return `${this.name} (${this.workerCount} workers, ${limitText})`;
  }

  /**
   * Creates a copy of the worker class with updated properties
   */
  public update(updates: Partial<Pick<WorkerClass, 'name' | 'billingLimit'>>): WorkerClass {
    return new WorkerClass(
      this.id,
      updates.name ?? this.name,
      updates.billingLimit ?? this.billingLimit,
      this.workerCount,
      this.createdAt,
      new Date()
    );
  }

  /**
   * Converts entity to DTO for API transmission
   */
  public toDto(): WorkerClassDto {
    return {
      id: this.id,
      name: this.name,
      billingLimit: this.billingLimit,
      workerCount: this.workerCount
    };
  }

  /**
   * Creates entity from DTO
   */
  public static fromDto(dto: WorkerClassDto): WorkerClass {
    return new WorkerClass(
      dto.id,
      dto.name,
      dto.billingLimit,
      dto.workerCount
    );
  }
}

/**
 * Worker class DTO interface for API communication
 */
export interface WorkerClassDto {
  id: number;
  name: string;
  billingLimit?: number;
  workerCount: number;
}

/**
 * Create worker class DTO interface
 */
export interface CreateWorkerClassDto {
  name: string;
  billingLimit?: number;
}

/**
 * Update worker class DTO interface
 */
export interface UpdateWorkerClassDto {
  name: string;
  billingLimit?: number;
}