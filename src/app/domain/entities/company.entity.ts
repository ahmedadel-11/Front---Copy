import { BaseEntity } from '../../core/abstractions/base-entity.interface';

/**
 * Company domain entity
 * Represents a company in the billing system
 */
export class Company implements BaseEntity {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly billingLimit?: number,
    public readonly workerCount: number = 0,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date
  ) {
    this.validateCompany();
  }

  /**
   * Validates company business rules
   */
  private validateCompany(): void {
    if (!this.name || this.name.trim().length === 0) {
      throw new Error('Company name is required');
    }

    if (this.name.trim().length < 2) {
      throw new Error('Company name must be at least 2 characters long');
    }

    if (this.billingLimit !== undefined && this.billingLimit < 0) {
      throw new Error('Billing limit cannot be negative');
    }

    if (this.workerCount < 0) {
      throw new Error('Worker count cannot be negative');
    }
  }

  /**
   * Checks if company has billing limit set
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
      : 'No limit set';
  }

  /**
   * Checks if company has workers
   */
  public hasWorkers(): boolean {
    return this.workerCount > 0;
  }

  /**
   * Creates a copy of the company with updated properties
   */
  public update(updates: Partial<Pick<Company, 'name' | 'billingLimit'>>): Company {
    return new Company(
      this.id,
      updates.name ?? this.name,
      updates.billingLimit ?? this.billingLimit,
      this.workerCount,
      this.createdAt,
      new Date()
    );
  }

  /**
   * Converts entity to plain object for API transmission
   */
  public toDto(): CompanyDto {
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
  public static fromDto(dto: CompanyDto): Company {
    return new Company(
      dto.id,
      dto.name,
      dto.billingLimit,
      dto.workerCount
    );
  }
}

/**
 * Company DTO interface for API communication
 */
export interface CompanyDto {
  id: number;
  name: string;
  billingLimit?: number;
  workerCount: number;
}

/**
 * Create company DTO interface
 */
export interface CreateCompanyDto {
  name: string;
  billingLimit?: number;
}

/**
 * Update company DTO interface
 */
export interface UpdateCompanyDto {
  name: string;
  billingLimit?: number;
}