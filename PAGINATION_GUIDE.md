# Pagination Support - Usage Guide

## Overview

Both `CompanyService` and `WorkerService` now support pagination using **dedicated paginated endpoints** as specified in the backend API documentation. The services maintain backward compatibility with separate methods for paginated and unpaginated requests.

## Important: Backend API Structure

The backend uses **separate endpoints** for pagination:
- ✅ `/api/companies` - Returns all companies (unpaginated)
- ✅ `/api/companies/paginated` - Returns paginated companies with search
- ✅ `/api/workers` - Returns all workers (unpaginated)
- ✅ `/api/workers/paginated` - Returns paginated workers with filters
- ✅ `/api/workers/by-company/{id}` - Returns all workers for a company
- ✅ `/api/workers/by-company/{id}/paginated` - Returns paginated workers for a company

## CompanyService Pagination

### Get All Companies (No Pagination)

```typescript
// Returns all companies as an array
// Uses: GET /api/companies
this.companyService.getCompanies()
  .subscribe(companies => {
    console.log(`Loaded ${companies.length} companies`);
  });
```

### Get Companies with Pagination

```typescript
// Returns paginated result
// Uses: GET /api/companies/paginated
this.companyService.getCompaniesPaginated(1, 20)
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

### Get Companies with Search

```typescript
// Search for companies by name (partial match)
// Uses: GET /api/companies/paginated?search=Acme&pageNumber=1&pageSize=20
this.companyService.getCompaniesPaginated(1, 20, 'Acme')
  .subscribe(result => {
    console.log(`Found ${result.totalCount} companies matching "Acme"`);
    result.data.forEach(company => {
      console.log(company.name); // e.g., "Acme Corporation", "Acme Industries"
    });
  });
```

### Component Example - Companies with Pagination and Search

```typescript
export class CompaniesComponent implements OnInit {
  paginatedCompanies: PaginatedResult<CompanyDto> | null = null;
  currentPage = 1;
  pageSize = 20;
  searchTerm = '';

  constructor(private companyService: CompanyService) {}

  ngOnInit() {
    this.loadCompanies();
  }

  loadCompanies() {
    // Uses: GET /api/companies/paginated
    this.companyService.getCompaniesPaginated(
      this.currentPage, 
      this.pageSize, 
      this.searchTerm || undefined // Only pass if not empty
    ).subscribe({
      next: (result) => {
        this.paginatedCompanies = result;
      },
      error: (err) => console.error('Failed to load companies', err)
    });
  }

  onSearchChange(searchTerm: string) {
    this.searchTerm = searchTerm;
    this.currentPage = 1; // Reset to first page on new search
    this.loadCompanies();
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

  clearSearch() {
    this.searchTerm = '';
    this.currentPage = 1;
    this.loadCompanies();
  }
}
```

## WorkerService Pagination

### Get All Workers (No Pagination)

```typescript
// Returns all workers as an array
// Uses: GET /api/workers
this.workerService.getWorkers()
  .subscribe(workers => {
    console.log(`Loaded ${workers.length} workers`);
  });
```

### Get Workers with Pagination

```typescript
// Returns paginated result
// Uses: GET /api/workers/paginated
this.workerService.getWorkersPaginated(1, 20)
  .subscribe(result => {
    console.log(`Page ${result.pageNumber} of ${result.totalPages}`);
    console.log(`Workers: ${result.data.length} of ${result.totalCount}`);
  });
```

### Get Workers with Filters

```typescript
// Filter by company
// Uses: GET /api/workers/paginated?companyId=123&pageNumber=1&pageSize=20
this.workerService.getWorkersPaginated(1, 20, 123)
  .subscribe(result => {
    console.log(`Company workers: ${result.totalCount}`);
  });

// Filter by email (exact match)
// Uses: GET /api/workers/paginated?email=john@acme.com
this.workerService.getWorkersPaginated(1, 20, undefined, 'john@acme.com')
  .subscribe(result => {
    if (result.totalCount > 0) {
      console.log('Found worker:', result.data[0].name);
    }
  });

// Include blocked workers
// Uses: GET /api/workers/paginated?includeBlocked=true
this.workerService.getWorkersPaginated(1, 20, undefined, undefined, true)
  .subscribe(result => {
    console.log(`Total workers (including blocked): ${result.totalCount}`);
  });

// Combine filters
this.workerService.getWorkersPaginated(
  1,        // pageNumber
  20,       // pageSize
  123,      // companyId
  undefined, // email
  false     // includeBlocked
).subscribe(result => {
  console.log(`Active workers for company 123: ${result.totalCount}`);
});
```

### Get Workers by Company (No Pagination)

```typescript
// Returns all workers for a company as an array
// Uses: GET /api/workers/by-company/{companyId}
this.workerService.getWorkersByCompany(companyId)
  .subscribe(workers => {
    console.log(`Company has ${workers.length} workers`);
  });
```

### Get Workers by Company with Pagination

```typescript
// Returns paginated workers for a company
// Uses: GET /api/workers/by-company/{companyId}/paginated
this.workerService.getWorkersByCompanyPaginated(companyId, 1, 20)
  .subscribe(result => {
    console.log(`Showing ${result.data.length} of ${result.totalCount} workers`);
  });

// Include blocked workers
this.workerService.getWorkersByCompanyPaginated(companyId, 1, 20, true)
  .subscribe(result => {
    console.log(`All workers (including blocked): ${result.totalCount}`);
  });
```

### Component Example - Workers with Advanced Filtering

```typescript
export class WorkersComponent implements OnInit {
  paginatedWorkers: PaginatedResult<WorkerDto> | null = null;
  currentPage = 1;
  pageSize = 20;
  
  // Filter options
  selectedCompanyId?: number;
  searchEmail?: string;
  includeBlocked = false;

  constructor(private workerService: WorkerService) {}

  ngOnInit() {
    this.loadWorkers();
  }

  // Load workers with all active filters
  loadWorkers() {
    if (this.selectedCompanyId) {
      // Use company-specific endpoint
      // Uses: GET /api/workers/by-company/{id}/paginated
      this.workerService.getWorkersByCompanyPaginated(
        this.selectedCompanyId,
        this.currentPage,
        this.pageSize,
        this.includeBlocked
      ).subscribe({
        next: (result) => {
          this.paginatedWorkers = result;
        },
        error: (err) => console.error('Failed to load workers', err)
      });
    } else {
      // Use general workers endpoint with filters
      // Uses: GET /api/workers/paginated
      this.workerService.getWorkersPaginated(
        this.currentPage,
        this.pageSize,
        undefined, // no companyId filter
        this.searchEmail,
        this.includeBlocked
      ).subscribe({
        next: (result) => {
          this.paginatedWorkers = result;
        },
        error: (err) => console.error('Failed to load workers', err)
      });
    }
  }

  // Filter by company
  filterByCompany(companyId: number | undefined) {
    this.selectedCompanyId = companyId;
    this.currentPage = 1; // Reset to first page
    this.loadWorkers();
  }

  // Search by email
  onEmailSearch(email: string) {
    this.searchEmail = email || undefined;
    this.currentPage = 1;
    this.loadWorkers();
  }

  // Toggle blocked workers
  toggleIncludeBlocked() {
    this.includeBlocked = !this.includeBlocked;
    this.currentPage = 1;
    this.loadWorkers();
  }

  // Clear all filters
  clearFilters() {
    this.selectedCompanyId = undefined;
    this.searchEmail = undefined;
    this.includeBlocked = false;
    this.currentPage = 1;
    this.loadWorkers();
  }

  nextPage() {
    if (this.paginatedWorkers?.hasNextPage) {
      this.currentPage++;
      this.loadWorkers();
    }
  }

  previousPage() {
    if (this.paginatedWorkers?.hasPreviousPage) {
      this.currentPage--;
      this.loadWorkers();
    }
  }

  goToPage(page: number) {
    this.currentPage = page;
    this.loadWorkers();
  }
}
```

## HTML Template Examples

### Companies with Search and Pagination

```html
<!-- Search input -->
<div class="search-bar">
  <input 
    type="text" 
    [(ngModel)]="searchTerm" 
    (input)="onSearchChange(searchTerm)"
    placeholder="Search companies by name...">
  <button *ngIf="searchTerm" (click)="clearSearch()">Clear</button>
</div>

<!-- Companies list -->
<div *ngIf="paginatedCompanies">
  <div class="companies-list">
    <div *ngFor="let company of paginatedCompanies.data" class="company-card">
      <h3>{{ company.name }}</h3>
      <p>Billing Limit: ${{ company.billingLimit | number:'1.2-2' }}</p>
      <p>Workers: {{ company.workerCount }}</p>
    </div>
  </div>

  <!-- Pagination controls -->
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

### Workers with Advanced Filters

```html
<!-- Filter controls -->
<div class="filters">
  <div class="filter-group">
    <label>Company:</label>
    <select [(ngModel)]="selectedCompanyId" (change)="filterByCompany(selectedCompanyId)">
      <option [value]="undefined">All Companies</option>
      <option *ngFor="let company of companies" [value]="company.id">
        {{ company.name }}
      </option>
    </select>
  </div>

  <div class="filter-group">
    <label>Email:</label>
    <input 
      type="email" 
      [(ngModel)]="searchEmail" 
      (input)="onEmailSearch(searchEmail)"
      placeholder="Search by email...">
  </div>

  <div class="filter-group">
    <label>
      <input 
        type="checkbox" 
        [(ngModel)]="includeBlocked" 
        (change)="toggleIncludeBlocked()">
      Include blocked workers
    </label>
  </div>

  <button (click)="clearFilters()">Clear All Filters</button>
</div>

<!-- Workers list -->
<div *ngIf="paginatedWorkers">
  <div class="workers-list">
    <div *ngFor="let worker of paginatedWorkers.data" class="worker-card">
      <h4>{{ worker.name }}</h4>
      <p>Email: {{ worker.email }}</p>
      <p>Company: {{ worker.companyName }}</p>
      <p>Class: {{ worker.workerClassName || 'None' }}</p>
      <p>Limit: ${{ worker.billingLimit | number:'1.2-2' }}</p>
    </div>
  </div>

  <!-- Pagination controls -->
  <div class="pagination">
    <button 
      (click)="previousPage()" 
      [disabled]="!paginatedWorkers.hasPreviousPage">
      Previous
    </button>
    
    <span>
      Page {{ paginatedWorkers.pageNumber }} of {{ paginatedWorkers.totalPages }}
      ({{ paginatedWorkers.totalCount }} total)
    </span>
    
    <button 
      (click)="nextPage()" 
      [disabled]="!paginatedWorkers.hasNextPage">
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

## API Endpoints Reference

### Companies Endpoints

```
GET /api/companies
  → Returns all companies (unpaginated)

GET /api/companies/paginated?pageNumber=1&pageSize=20&search=Acme
  → Returns paginated companies with optional search
  Parameters:
    - pageNumber: Page number (default: 1, min: 1)
    - pageSize: Items per page (default: 20, min: 1, max: 200)
    - search: Filter by company name (partial match, optional)
```

### Workers Endpoints

```
GET /api/workers
  → Returns all workers (unpaginated)

GET /api/workers/paginated?companyId=123&email=john@acme.com&includeBlocked=false&pageNumber=1&pageSize=20
  → Returns paginated workers with filters
  Parameters:
    - companyId: Filter by company ID (optional)
    - email: Filter by exact email match (optional)
    - includeBlocked: Include blocked workers (default: false)
    - pageNumber: Page number (default: 1, min: 1)
    - pageSize: Items per page (default: 20, min: 1, max: 200)

GET /api/workers/by-company/{companyId}
  → Returns all workers for a specific company (unpaginated)

GET /api/workers/by-company/{companyId}/paginated?includeBlocked=false&pageNumber=1&pageSize=20
  → Returns paginated workers for a specific company
  Parameters:
    - includeBlocked: Include blocked workers (default: false)
    - pageNumber: Page number (default: 1)
    - pageSize: Items per page (default: 20, max: 200)
```

## Method Signatures

### CompanyService

```typescript
// Get all companies (unpaginated)
getCompanies(): Observable<CompanyDto[]>

// Get companies with pagination and optional search
getCompaniesPaginated(
  pageNumber: number = 1,
  pageSize: number = 20,
  search?: string
): Observable<PaginatedResult<CompanyDto>>

// Single company operations
getCompany(id: number): Observable<CompanyDto>
createCompany(company: CreateCompanyDto): Observable<CompanyDto>
updateCompany(id: number, company: UpdateCompanyDto): Observable<CompanyDto>
deleteCompany(id: number): Observable<void>
```

### WorkerService

```typescript
// Get all workers (unpaginated)
getWorkers(): Observable<WorkerDto[]>

// Get workers with pagination and filters
getWorkersPaginated(
  pageNumber: number = 1,
  pageSize: number = 20,
  companyId?: number,
  email?: string,
  includeBlocked: boolean = false
): Observable<PaginatedResult<WorkerDto>>

// Get workers by company (unpaginated)
getWorkersByCompany(companyId: number): Observable<WorkerDto[]>

// Get workers by company with pagination
getWorkersByCompanyPaginated(
  companyId: number,
  pageNumber: number = 1,
  pageSize: number = 20,
  includeBlocked: boolean = false
): Observable<PaginatedResult<WorkerDto>>

// Single worker operations
getWorker(id: number): Observable<WorkerDto>
getWorkerByEmail(email: string): Observable<WorkerDto>
createWorker(worker: CreateWorkerDto): Observable<WorkerDto>
updateWorker(id: number, worker: UpdateWorkerDto): Observable<WorkerDto>
deleteWorker(id: number): Observable<void>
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

### Migrating from Old Implementation

If you were using the previous method overloading approach, here's how to migrate:

#### Companies - Before

```typescript
// Old method overloading approach (DEPRECATED)
this.companyService.getCompanies(1, 20, true)
  .subscribe(result => {
    this.companies = result.data;
  });
```

#### Companies - After

```typescript
// New dedicated endpoint approach (CORRECT)
this.companyService.getCompaniesPaginated(1, 20)
  .subscribe(result => {
    this.companies = result.data;
  });

// With search
this.companyService.getCompaniesPaginated(1, 20, 'Acme')
  .subscribe(result => {
    this.companies = result.data;
  });
```

#### Workers - Before

```typescript
// Old method overloading approach (DEPRECATED)
this.workerService.getWorkers(1, 20, true)
  .subscribe(result => {
    this.workers = result.data;
  });

this.workerService.getWorkersByCompany(companyId, 1, 20, true)
  .subscribe(result => {
    this.workers = result.data;
  });
```

#### Workers - After

```typescript
// New dedicated endpoint approach (CORRECT)
this.workerService.getWorkersPaginated(1, 20)
  .subscribe(result => {
    this.workers = result.data;
  });

// With filters
this.workerService.getWorkersPaginated(1, 20, companyId)
  .subscribe(result => {
    this.workers = result.data;
  });

// By company paginated
this.workerService.getWorkersByCompanyPaginated(companyId, 1, 20)
  .subscribe(result => {
    this.workers = result.data;
  });
```

### Unpaginated Requests (No Changes Needed)

```typescript
// These still work exactly as before
this.companyService.getCompanies()
  .subscribe(companies => {
    this.companies = companies;
  });

this.workerService.getWorkers()
  .subscribe(workers => {
    this.workers = workers;
  });

this.workerService.getWorkersByCompany(companyId)
  .subscribe(workers => {
    this.workers = workers;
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

✅ **Separate Endpoints**: Backend uses dedicated `/paginated` endpoints
✅ **CompanyService**: 
   - `getCompanies()` - Unpaginated
   - `getCompaniesPaginated(page, size, search?)` - Paginated with search
✅ **WorkerService**: 
   - `getWorkers()` - Unpaginated
   - `getWorkersPaginated(page, size, companyId?, email?, includeBlocked?)` - Paginated with filters
   - `getWorkersByCompany(id)` - Unpaginated by company
   - `getWorkersByCompanyPaginated(id, page, size, includeBlocked?)` - Paginated by company
✅ **Backward Compatible**: Existing unpaginated methods unchanged
✅ **Rich Filtering**: Companies support search, workers support multiple filters
✅ **Type Safe**: Full TypeScript support with `PaginatedResult<T>`

## Quick Reference

| Need to... | Use this method |
|------------|----------------|
| Get all companies | `getCompanies()` |
| Search companies with pagination | `getCompaniesPaginated(1, 20, 'Acme')` |
| Get all workers | `getWorkers()` |
| Get workers paginated | `getWorkersPaginated(1, 20)` |
| Filter workers by company | `getWorkersPaginated(1, 20, companyId)` |
| Search worker by email | `getWorkersPaginated(1, 20, undefined, 'email@example.com')` |
| Get company workers | `getWorkersByCompany(companyId)` |
| Get company workers paginated | `getWorkersByCompanyPaginated(companyId, 1, 20)` |

---

**Updated**: November 2025  
**Backend API Version**: 1.0  
**Status**: ✅ Production Ready
