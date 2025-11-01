# Pagination Support - Usage Guide

## Overview

Both `CompanyService` and `WorkerService` now support optional pagination. The services use **method overloading** to maintain backward compatibility while adding pagination capabilities.

## CompanyService Pagination

### Get All Companies (No Pagination)

```typescript
// Returns all companies as an array
this.companyService.getCompanies()
  .subscribe(companies => {
    console.log(`Loaded ${companies.length} companies`);
  });
```

### Get Companies with Pagination

```typescript
// Returns paginated result
this.companyService.getCompanies(1, 20, true)
  .subscribe(result => {
    console.log(`Page ${result.pageNumber} of ${result.totalPages}`);
    console.log(`Showing ${result.data.length} of ${result.totalCount} companies`);
    console.log('Has next page:', result.hasNextPage);
    console.log('Has previous page:', result.hasPreviousPage);
    
    // Access the companies
    result.data.forEach(company => {
      console.log(company.name);
    });
  });
```

### Component Example - Companies with Pagination

```typescript
export class CompaniesComponent implements OnInit {
  paginatedCompanies: PaginatedResult<CompanyDto> | null = null;
  currentPage = 1;
  pageSize = 20;

  constructor(private companyService: CompanyService) {}

  ngOnInit() {
    this.loadCompanies();
  }

  loadCompanies() {
    this.companyService.getCompanies(this.currentPage, this.pageSize, true)
      .subscribe({
        next: (result) => {
          this.paginatedCompanies = result;
        },
        error: (err) => console.error('Failed to load companies', err)
      });
  }

  nextPage() {
    if (this.paginatedCompanies?.hasNextPage) {
      this.currentPage++;
      this.loadCompanies();
    }
  }

  previousPage() {
    if (this.paginatedCompanies?.hasPreviousPage) {
      this.currentPage--;
      this.loadCompanies();
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.loadCompanies();
  }
}
```

## WorkerService Pagination

### Get All Workers (No Pagination)

```typescript
// Returns all workers as an array
this.workerService.getWorkers()
  .subscribe(workers => {
    console.log(`Loaded ${workers.length} workers`);
  });
```

### Get Workers with Pagination

```typescript
// Returns paginated result
this.workerService.getWorkers(1, 20, true)
  .subscribe(result => {
    console.log(`Page ${result.pageNumber} of ${result.totalPages}`);
    console.log(`Workers: ${result.data.length} of ${result.totalCount}`);
  });
```

### Get Workers by Company (No Pagination)

```typescript
// Returns all workers for a company as an array
this.workerService.getWorkersByCompany(companyId)
  .subscribe(workers => {
    console.log(`Company has ${workers.length} workers`);
  });
```

### Get Workers by Company with Pagination

```typescript
// Returns paginated workers for a company
this.workerService.getWorkersByCompany(companyId, 1, 10, true)
  .subscribe(result => {
    console.log(`Showing ${result.data.length} of ${result.totalCount} workers`);
  });
```

### Component Example - Workers with Pagination

```typescript
export class WorkersComponent implements OnInit {
  paginatedWorkers: PaginatedResult<WorkerDto> | null = null;
  currentPage = 1;
  pageSize = 20;
  selectedCompanyId?: number;

  constructor(private workerService: WorkerService) {}

  ngOnInit() {
    this.loadWorkers();
  }

  // Load all workers with pagination
  loadWorkers() {
    this.workerService.getWorkers(this.currentPage, this.pageSize, true)
      .subscribe({
        next: (result) => {
          this.paginatedWorkers = result;
        },
        error: (err) => console.error('Failed to load workers', err)
      });
  }

  // Filter by company with pagination
  filterByCompany(companyId: number) {
    this.selectedCompanyId = companyId;
    this.currentPage = 1;
    
    this.workerService.getWorkersByCompany(companyId, this.currentPage, this.pageSize, true)
      .subscribe({
        next: (result) => {
          this.paginatedWorkers = result;
        },
        error: (err) => console.error('Failed to load workers', err)
      });
  }

  // Clear company filter
  clearFilter() {
    this.selectedCompanyId = undefined;
    this.currentPage = 1;
    this.loadWorkers();
  }

  nextPage() {
    if (this.paginatedWorkers?.hasNextPage) {
      this.currentPage++;
      
      if (this.selectedCompanyId) {
        this.filterByCompany(this.selectedCompanyId);
      } else {
        this.loadWorkers();
      }
    }
  }

  previousPage() {
    if (this.paginatedWorkers?.hasPreviousPage) {
      this.currentPage--;
      
      if (this.selectedCompanyId) {
        this.filterByCompany(this.selectedCompanyId);
      } else {
        this.loadWorkers();
      }
    }
  }
}
```

## HTML Template Example

```html
<!-- Companies with pagination -->
<div *ngIf="paginatedCompanies">
  <div class="companies-list">
    <div *ngFor="let company of paginatedCompanies.data" class="company-card">
      <h3>{{ company.name }}</h3>
      <p>Billing Limit: ${{ company.billingLimit | number:'1.2-2' }}</p>
      <p>Workers: {{ company.workerCount }}</p>
    </div>
  </div>

  <div class="pagination">
    <button 
      (click)="previousPage()" 
      [disabled]="!paginatedCompanies.hasPreviousPage">
      Previous
    </button>
    
    <span>
      Page {{ paginatedCompanies.pageNumber }} of {{ paginatedCompanies.totalPages }}
      ({{ paginatedCompanies.totalCount }} total items)
    </span>
    
    <button 
      (click)="nextPage()" 
      [disabled]="!paginatedCompanies.hasNextPage">
      Next
    </button>
  </div>
</div>
```

## Advanced Pagination Component

```typescript
export class PaginationComponent {
  @Input() paginatedResult: PaginatedResult<any> | null = null;
  @Output() pageChange = new EventEmitter<number>();

  get pages(): number[] {
    if (!this.paginatedResult) return [];
    
    const total = this.paginatedResult.totalPages;
    const current = this.paginatedResult.pageNumber;
    const delta = 2; // Show 2 pages before and after current
    
    const range: number[] = [];
    const rangeWithDots: number[] = [];
    
    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
        range.push(i);
      }
    }
    
    return range;
  }

  goToPage(page: number) {
    if (page < 1 || !this.paginatedResult) return;
    if (page > this.paginatedResult.totalPages) return;
    
    this.pageChange.emit(page);
  }

  first() {
    this.goToPage(1);
  }

  last() {
    if (this.paginatedResult) {
      this.goToPage(this.paginatedResult.totalPages);
    }
  }

  next() {
    if (this.paginatedResult?.hasNextPage) {
      this.goToPage(this.paginatedResult.pageNumber + 1);
    }
  }

  previous() {
    if (this.paginatedResult?.hasPreviousPage) {
      this.goToPage(this.paginatedResult.pageNumber - 1);
    }
  }
}
```

## API Endpoints

The backend should support these query parameters:

### Companies
```
GET /api/companies?pageNumber=1&pageSize=20
```

### Workers
```
GET /api/workers?pageNumber=1&pageSize=20
GET /api/workers/by-company/123?pageNumber=1&pageSize=20
```

## Method Signatures

### CompanyService

```typescript
// No pagination - returns array
getCompanies(): Observable<CompanyDto[]>

// With pagination - returns paginated result
getCompanies(pageNumber: number, pageSize: number, paginated: true): Observable<PaginatedResult<CompanyDto>>
```

### WorkerService

```typescript
// No pagination - returns array
getWorkers(): Observable<WorkerDto[]>
getWorkersByCompany(companyId: number): Observable<WorkerDto[]>

// With pagination - returns paginated result
getWorkers(pageNumber: number, pageSize: number, paginated: true): Observable<PaginatedResult<WorkerDto>>
getWorkersByCompany(companyId: number, pageNumber: number, pageSize: number, paginated: true): Observable<PaginatedResult<WorkerDto>>
```

## PaginatedResult Interface

```typescript
interface PaginatedResult<T> {
  data: T[];                  // The items for the current page
  totalCount: number;         // Total number of items
  pageNumber: number;         // Current page number
  pageSize: number;           // Items per page
  totalPages: number;         // Total number of pages
  hasNextPage: boolean;       // Can navigate to next page
  hasPreviousPage: boolean;   // Can navigate to previous page
}
```

## Migration Guide

### Before (No Pagination)

```typescript
// Old code - still works!
this.companyService.getCompanies()
  .subscribe(companies => {
    this.companies = companies;
  });
```

### After (With Pagination)

```typescript
// New code - add pagination
this.companyService.getCompanies(1, 20, true)
  .subscribe(result => {
    this.companies = result.data;
    this.pagination = result;
  });
```

## Best Practices

1. **Default Page Size**: Use 20 as a default page size for most lists
2. **Large Lists**: Use 50-100 for admin views or data exports
3. **Mobile**: Use smaller page sizes (10-15) for mobile views
4. **Save State**: Store current page in component state
5. **URL Params**: Consider using query params for page number (for bookmarking)
6. **Loading States**: Show loading indicator during page changes
7. **Error Handling**: Handle pagination errors gracefully

## Example with Loading State

```typescript
export class CompaniesComponent {
  companies: CompanyDto[] = [];
  pagination: PaginatedResult<CompanyDto> | null = null;
  loading = false;
  error: string | null = null;

  constructor(private companyService: CompanyService) {}

  loadPage(page: number) {
    this.loading = true;
    this.error = null;

    this.companyService.getCompanies(page, 20, true)
      .pipe(
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (result) => {
          this.companies = result.data;
          this.pagination = result;
        },
        error: (err) => {
          this.error = 'Failed to load companies';
          console.error(err);
        }
      });
  }
}
```

---

## Summary

✅ Both `CompanyService` and `WorkerService` support pagination
✅ Backward compatible - existing code continues to work
✅ Use the 3rd parameter `paginated: true` to get paginated results
✅ `PaginatedResult<T>` interface provides all pagination metadata
✅ Easy to implement in components with built-in navigation helpers
