import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, debounceTime, distinctUntilChanged, map } from 'rxjs';

export interface SearchFilter {
  field: string;
  operator: 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'greaterThanOrEqual' | 'lessThanOrEqual' | 'between';
  value: any;
  value2?: any; // For 'between' operator
  dataType: 'string' | 'number' | 'date' | 'boolean';
}

export interface SearchCriteria {
  searchTerm: string;
  filters: SearchFilter[];
  sortField?: string;
  sortDirection: 'asc' | 'desc';
  page: number;
  pageSize: number;
}

export interface SearchResult<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  private searchTermSubject = new BehaviorSubject<string>('');
  private filtersSubject = new BehaviorSubject<SearchFilter[]>([]);
  private sortSubject = new BehaviorSubject<{field: string, direction: 'asc' | 'desc'}>({field: '', direction: 'asc'});

  public searchTerm$ = this.searchTermSubject.asObservable().pipe(
    debounceTime(300),
    distinctUntilChanged()
  );

  public filters$ = this.filtersSubject.asObservable();
  public sort$ = this.sortSubject.asObservable();

  constructor() {}

  // Set search term
  setSearchTerm(term: string): void {
    this.searchTermSubject.next(term);
  }

  // Get current search term
  getSearchTerm(): string {
    return this.searchTermSubject.value;
  }

  // Add filter
  addFilter(filter: SearchFilter): void {
    const currentFilters = this.filtersSubject.value;
    const existingIndex = currentFilters.findIndex(f => f.field === filter.field);
    
    if (existingIndex >= 0) {
      currentFilters[existingIndex] = filter;
    } else {
      currentFilters.push(filter);
    }
    
    this.filtersSubject.next([...currentFilters]);
  }

  // Remove filter
  removeFilter(field: string): void {
    const currentFilters = this.filtersSubject.value;
    const filtered = currentFilters.filter(f => f.field !== field);
    this.filtersSubject.next(filtered);
  }

  // Clear all filters
  clearFilters(): void {
    this.filtersSubject.next([]);
  }

  // Get current filters
  getFilters(): SearchFilter[] {
    return this.filtersSubject.value;
  }

  // Set sort
  setSort(field: string, direction: 'asc' | 'desc'): void {
    this.sortSubject.next({ field, direction });
  }

  // Get current sort
  getSort(): {field: string, direction: 'asc' | 'desc'} {
    return this.sortSubject.value;
  }

  // Client-side search and filter function (for when we don't have server-side search)
  performClientSearch<T>(
    data: T[], 
    searchFields: string[], 
    criteria: Partial<SearchCriteria>
  ): SearchResult<T> {
    let filteredData = [...data];

    // Apply search term
    if (criteria.searchTerm) {
      const searchTerm = criteria.searchTerm.toLowerCase();
      filteredData = filteredData.filter(item => 
        searchFields.some(field => {
          const value = this.getNestedProperty(item, field);
          return value && value.toString().toLowerCase().includes(searchTerm);
        })
      );
    }

    // Apply filters
    if (criteria.filters) {
      criteria.filters.forEach(filter => {
        filteredData = filteredData.filter(item => 
          this.applyFilter(item, filter)
        );
      });
    }

    // Apply sorting
    if (criteria.sortField) {
      filteredData.sort((a, b) => {
        const aValue = this.getNestedProperty(a, criteria.sortField!);
        const bValue = this.getNestedProperty(b, criteria.sortField!);
        
        let comparison = 0;
        if (aValue > bValue) comparison = 1;
        if (aValue < bValue) comparison = -1;
        
        return criteria.sortDirection === 'desc' ? -comparison : comparison;
      });
    }

    // Apply pagination
    const page = criteria.page || 1;
    const pageSize = criteria.pageSize || 10;
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedData = filteredData.slice(startIndex, endIndex);
    
    const totalCount = filteredData.length;
    const totalPages = Math.ceil(totalCount / pageSize);

    return {
      data: paginatedData,
      totalCount,
      page,
      pageSize,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1
    };
  }

  // Helper method to get nested property value
  private getNestedProperty(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
  }

  // Helper method to apply individual filter
  private applyFilter(item: any, filter: SearchFilter): boolean {
    const value = this.getNestedProperty(item, filter.field);
    const filterValue = filter.value;

    if (value == null || value == undefined) return false;

    switch (filter.operator) {
      case 'contains':
        return value.toString().toLowerCase().includes(filterValue.toString().toLowerCase());
      
      case 'equals':
        return value.toString().toLowerCase() === filterValue.toString().toLowerCase();
      
      case 'startsWith':
        return value.toString().toLowerCase().startsWith(filterValue.toString().toLowerCase());
      
      case 'endsWith':
        return value.toString().toLowerCase().endsWith(filterValue.toString().toLowerCase());
      
      case 'greaterThan':
        return Number(value) > Number(filterValue);
      
      case 'lessThan':
        return Number(value) < Number(filterValue);
      
      case 'greaterThanOrEqual':
        return Number(value) >= Number(filterValue);
      
      case 'lessThanOrEqual':
        return Number(value) <= Number(filterValue);
      
      case 'between':
        const numValue = Number(value);
        return numValue >= Number(filterValue) && numValue <= Number(filter.value2);
      
      default:
        return true;
    }
  }

  // Reset all search criteria
  reset(): void {
    this.searchTermSubject.next('');
    this.filtersSubject.next([]);
    this.sortSubject.next({ field: '', direction: 'asc' });
  }

  // Get search suggestions based on data
  getSearchSuggestions<T>(data: T[], fields: string[], searchTerm: string): string[] {
    if (!searchTerm || searchTerm.length < 2) return [];

    const suggestions: Set<string> = new Set();
    const term = searchTerm.toLowerCase();

    data.forEach(item => {
      fields.forEach(field => {
        const value = this.getNestedProperty(item, field);
        if (value && value.toString().toLowerCase().includes(term)) {
          suggestions.add(value.toString());
        }
      });
    });

    return Array.from(suggestions).slice(0, 10); // Limit to 10 suggestions
  }
}