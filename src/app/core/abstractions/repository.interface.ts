import { Observable } from 'rxjs';

/**
 * Generic repository interface following Repository Pattern
 * Provides abstraction for data access operations
 * Follows Interface Segregation Principle
 */
export interface IRepository<T, TId = number> {
  /**
   * Retrieves all entities
   */
  getAll(): Observable<T[]>;

  /**
   * Retrieves entity by ID
   * @param id - Entity identifier
   */
  getById(id: TId): Observable<T>;

  /**
   * Creates a new entity
   * @param entity - Entity to create
   */
  create(entity: Omit<T, 'id'>): Observable<T>;

  /**
   * Updates an existing entity
   * @param id - Entity identifier
   * @param entity - Entity data to update
   */
  update(id: TId, entity: Partial<T>): Observable<T>;

  /**
   * Deletes an entity
   * @param id - Entity identifier
   */
  delete(id: TId): Observable<void>;
}

/**
 * Extended repository interface with search capabilities
 */
export interface ISearchableRepository<T, TId = number, TSearchCriteria = any> 
  extends IRepository<T, TId> {
  
  /**
   * Searches entities based on criteria
   * @param criteria - Search criteria
   */
  search(criteria: TSearchCriteria): Observable<T[]>;

  /**
   * Counts entities matching criteria
   * @param criteria - Search criteria
   */
  count(criteria?: TSearchCriteria): Observable<number>;
}