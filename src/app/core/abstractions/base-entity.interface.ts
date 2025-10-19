/**
 * Base interface for all domain entities
 * Follows Single Responsibility Principle
 */
export interface BaseEntity {
  readonly id: number;
  readonly createdAt?: Date;
  readonly updatedAt?: Date;
}

/**
 * Base interface for entities with soft delete capability
 */
export interface SoftDeletableEntity extends BaseEntity {
  readonly deletedAt?: Date;
  readonly isDeleted: boolean;
}

/**
 * Base interface for entities with audit trail
 */
export interface AuditableEntity extends BaseEntity {
  readonly createdBy?: string;
  readonly updatedBy?: string;
  readonly version?: number;
}