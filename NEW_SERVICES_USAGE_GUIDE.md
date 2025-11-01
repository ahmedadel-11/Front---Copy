# New API Services - Usage Examples

This guide shows how to use the newly implemented API services for the billing system frontend.

## Services Added

1. **LegacyService** - Access legacy USLDeskTop database (read-only)
2. **SyncService** - Synchronize legacy data to new database
3. **LimitService** - Updated with new endpoints for billing limits

## Installation

All services are automatically available through dependency injection:

```typescript
import { LegacyService, SyncService, LimitService } from './services';

constructor(
  private legacyService: LegacyService,
  private syncService: SyncService,
  private limitService: LimitService
) {}
```

---

## 1. LegacyService Examples

### Browse Legacy Companies

```typescript
// Component example
export class LegacyDataComponent {
  legacyCompanies$ = new BehaviorSubject<PaginatedResult<LegacyCompanyDto> | null>(null);
  
  constructor(private legacyService: LegacyService) {}

  loadLegacyCompanies(searchTerm: string = '', page: number = 1) {
    this.legacyService.getLegacyCompanies(searchTerm, page, 20)
      .subscribe({
        next: (result) => {
          this.legacyCompanies$.next(result);
          console.log(`Found ${result.totalCount} companies across ${result.totalPages} pages`);
        },
        error: (err) => console.error('Failed to load legacy companies', err)
      });
  }

  // Navigate to next page
  nextPage() {
    const current = this.legacyCompanies$.value;
    if (current?.hasNextPage) {
      this.loadLegacyCompanies('', current.pageNumber + 1);
    }
  }
}
```

### View Legacy Company Details

```typescript
viewCompanyDetails(customerId: number) {
  this.legacyService.getLegacyCompanyById(customerId)
    .subscribe({
      next: (company) => {
        console.log('Company:', company.customerName);
        console.log('Type:', company.customerType === 1 ? 'Company' : 'Individual');
        console.log('Notes:', company.notes || 'No notes');
      },
      error: (err) => console.error('Company not found', err)
    });
}
```

### Browse Legacy Workers

```typescript
// Get all workers with pagination
loadLegacyWorkers(page: number = 1) {
  this.legacyService.getLegacyWorkers(
    undefined,     // customerId filter (optional)
    undefined,     // email filter (optional)
    false,         // includeBlocked
    page,          // page number
    20             // page size
  ).subscribe({
    next: (result) => {
      console.log(`Workers: ${result.data.length} of ${result.totalCount}`);
      result.data.forEach(worker => {
        console.log(`- ${worker.fullName} (${worker.personEmail})`);
      });
    }
  });
}

// Get workers for specific company
loadCompanyWorkers(customerId: number) {
  this.legacyService.getLegacyWorkersByCompany(customerId, false, 1, 50)
    .subscribe({
      next: (result) => {
        console.log(`Company has ${result.totalCount} workers`);
      }
    });
}

// Search by email
findWorkerByEmail(email: string) {
  this.legacyService.getLegacyWorkers(undefined, email)
    .subscribe({
      next: (result) => {
        if (result.data.length > 0) {
          const worker = result.data[0];
          console.log('Found:', worker.fullName);
          console.log('Balance:', worker.personBalance);
        }
      }
    });
}
```

---

## 2. SyncService Examples

### Full Legacy Data Migration

```typescript
export class DataMigrationComponent {
  syncInProgress = false;

  constructor(private syncService: SyncService) {}

  performFullSync() {
    if (confirm('This will sync ALL legacy data. Continue?')) {
      this.syncInProgress = true;
      
      this.syncService.syncAllLegacyData()
        .subscribe({
          next: (result) => {
            this.syncInProgress = false;
            console.log('Sync completed successfully!');
            console.log(`Companies: ${result.companiesCreated} created, ${result.companiesUpdated} updated`);
            console.log(`Workers: ${result.workersCreated} created, ${result.workersUpdated} updated`);
            
            alert(`Migration complete!\nCompanies: +${result.companiesCreated}\nWorkers: +${result.workersCreated}`);
          },
          error: (err) => {
            this.syncInProgress = false;
            console.error('Sync failed:', err);
            alert('Migration failed. Check console for details.');
          }
        });
    }
  }
}
```

### Sync Single Company (Incremental)

```typescript
syncSingleCompany(legacyCustomerId: number, companyName: string) {
  if (confirm(`Import "${companyName}" from legacy database?`)) {
    this.syncService.syncSingleCompany(legacyCustomerId)
      .subscribe({
        next: (result) => {
          console.log('Company sync result:', result);
          if (result.companiesCreated > 0) {
            alert(`Successfully imported "${companyName}" with ${result.workersCreated} workers`);
          } else if (result.companiesUpdated > 0) {
            alert(`Updated "${companyName}" - added ${result.workersCreated} workers`);
          }
        },
        error: (err) => console.error('Sync failed:', err)
      });
  }
}
```

### Legacy Browse + Import Workflow

```typescript
export class LegacyImportComponent {
  selectedCompany: LegacyCompanyDto | null = null;
  workers: LegacyWorkerDto[] = [];

  constructor(
    private legacyService: LegacyService,
    private syncService: SyncService
  ) {}

  // Step 1: Browse legacy companies
  searchLegacyCompanies(term: string) {
    this.legacyService.getLegacyCompanies(term, 1, 20)
      .subscribe({
        next: (result) => {
          // Display companies in UI
        }
      });
  }

  // Step 2: Preview workers
  previewCompanyWorkers(company: LegacyCompanyDto) {
    this.selectedCompany = company;
    
    this.legacyService.getLegacyWorkersByCompany(company.customerID)
      .subscribe({
        next: (result) => {
          this.workers = result.data;
          console.log(`Preview: ${result.totalCount} workers`);
        }
      });
  }

  // Step 3: Import to new system
  importCompany() {
    if (!this.selectedCompany) return;

    this.syncService.syncSingleCompany(this.selectedCompany.customerID)
      .subscribe({
        next: (result) => {
          alert(`Imported ${result.workersCreated} workers`);
          // Refresh new companies list
        }
      });
  }
}
```

---

## 3. LimitService Examples (Updated)

### Get Worker Limit Breakdown

```typescript
export class WorkerDetailsComponent {
  breakdown: WorkerLimitBreakdown | null = null;

  constructor(private limitService: LimitService) {}

  loadWorkerLimitBreakdown(workerId: number) {
    this.limitService.getWorkerBreakdownById(workerId)
      .subscribe({
        next: (breakdown) => {
          this.breakdown = breakdown;
          
          console.log('Worker:', breakdown.workerName);
          console.log('Effective Limit:', breakdown.effectiveLimit);
          console.log('Source:', breakdown.effectiveLimitScope);
          console.log('Explanation:', breakdown.priorityExplanation);
          
          // Display in UI with icons
          const icon = breakdown.effectiveLimitScope === 'Class' ? '👥' :
                       breakdown.effectiveLimitScope === 'Worker' ? '👤' : '🏢';
          console.log(`${icon} $${breakdown.effectiveLimit} from ${breakdown.effectiveLimitSource}`);
        }
      });
  }

  // Alternative: Get by email
  loadByEmail(email: string) {
    this.limitService.getWorkerBreakdownByEmail(email)
      .subscribe({
        next: (breakdown) => {
          this.breakdown = breakdown;
        }
      });
  }
}
```

### Validate Billing Amount Before Charge

```typescript
export class BillingComponent {
  constructor(private limitService: LimitService) {}

  validateAndCharge(workerId: number, amount: number) {
    this.limitService.validateBillingAmountForWorker(workerId, amount)
      .subscribe({
        next: (validation) => {
          if (validation.isValid) {
            console.log('✅', validation.message);
            this.processBilling(workerId, amount);
          } else {
            console.error('❌', validation.message);
            console.error(`Exceeds by: $${validation.excessAmount}`);
            
            alert(
              `Cannot process charge!\n` +
              `Amount: $${validation.proposedAmount}\n` +
              `Limit: $${validation.effectiveLimit}\n` +
              `Excess: $${validation.excessAmount}`
            );
          }
        },
        error: (err) => console.error('Validation failed:', err)
      });
  }

  processBilling(workerId: number, amount: number) {
    // Proceed with actual billing
    console.log(`Processing $${amount} for worker ${workerId}`);
  }
}
```

### Dashboard: All Workers with Limits

```typescript
export class DashboardComponent implements OnInit {
  workerBreakdowns: WorkerLimitBreakdown[] = [];
  groupedByCompany: { [company: string]: WorkerLimitBreakdown[] } = {};

  constructor(private limitService: LimitService) {}

  ngOnInit() {
    this.loadAllWorkersLimits();
  }

  loadAllWorkersLimits() {
    this.limitService.getAllWorkersBreakdown()
      .subscribe({
        next: (breakdowns) => {
          this.workerBreakdowns = breakdowns;
          
          // Group by company for display
          this.groupedByCompany = breakdowns.reduce((acc, worker) => {
            const company = worker.companyName;
            if (!acc[company]) {
              acc[company] = [];
            }
            acc[company].push(worker);
            return acc;
          }, {} as { [key: string]: WorkerLimitBreakdown[] });

          console.log(`Loaded limits for ${breakdowns.length} workers`);
        }
      });
  }

  // Helper to get icon for scope
  getScopeIcon(scope: string): string {
    switch (scope) {
      case 'Class': return '👥';
      case 'Worker': return '👤';
      case 'Company': return '🏢';
      default: return '';
    }
  }
}
```

HTML Template example:
```html
<div *ngFor="let company of groupedByCompany | keyvalue">
  <h3>{{ company.key }}</h3>
  <table>
    <tr *ngFor="let worker of company.value">
      <td>{{ getScopeIcon(worker.effectiveLimitScope) }}</td>
      <td>{{ worker.workerName }}</td>
      <td>{{ worker.workerEmail }}</td>
      <td>${{ worker.effectiveLimit | number:'1.2-2' }}</td>
      <td>{{ worker.effectiveLimitScope }}</td>
      <td class="tooltip">
        ℹ️
        <span class="tooltiptext">{{ worker.priorityExplanation }}</span>
      </td>
    </tr>
  </table>
</div>
```

### Get Priority System Documentation

```typescript
export class HelpComponent {
  priorityDoc: PrioritySystemDoc | null = null;

  constructor(private limitService: LimitService) {}

  loadPrioritySystemInfo() {
    this.limitService.getPrioritySystemDocumentation()
      .subscribe({
        next: (doc) => {
          this.priorityDoc = doc;
          
          console.log(doc.title);
          console.log(doc.description);
          
          doc.tiers.forEach(tier => {
            console.log(`\n${tier.icon} Priority ${tier.priority}: ${tier.name}`);
            console.log(`   ${tier.description}`);
            console.log(`   Use Case: ${tier.useCase}`);
            console.log(`   Example: ${tier.example}`);
          });
          
          // Display example scenario
          const ex = doc.exampleScenario;
          console.log(`\nExample: ${ex.worker}`);
          console.log(`Result: $${ex.result.effectiveLimit} (${ex.result.reason})`);
        }
      });
  }
}
```

---

## 4. Complete Workflow Examples

### Workflow: Legacy Import + Limit Setup

```typescript
export class ImportWorkflowComponent {
  constructor(
    private legacyService: LegacyService,
    private syncService: SyncService,
    private limitService: LimitService,
    private companyService: CompanyService
  ) {}

  async importAndSetupLimits() {
    try {
      // 1. Find legacy company
      const legacyCompanies = await firstValueFrom(
        this.legacyService.getLegacyCompanies('Acme', 1, 10)
      );
      
      const targetCompany = legacyCompanies.data[0];
      console.log('Found:', targetCompany.customerName);

      // 2. Preview workers
      const workers = await firstValueFrom(
        this.legacyService.getLegacyWorkersByCompany(targetCompany.customerID)
      );
      console.log(`Will import ${workers.totalCount} workers`);

      // 3. Sync to new database
      const syncResult = await firstValueFrom(
        this.syncService.syncSingleCompany(targetCompany.customerID)
      );
      console.log('Sync result:', syncResult);

      // 4. Get newly created company
      const companies = await firstValueFrom(
        this.companyService.getCompanies()
      );
      const newCompany = companies.find(c => c.name === targetCompany.customerName);

      // 5. Verify limits are set
      if (newCompany) {
        const companyLimit = await firstValueFrom(
          this.limitService.getLimitByCompanyId(newCompany.id)
        );
        console.log('Company limit:', companyLimit.billingLimit);

        // 6. Check individual worker limits
        const allLimits = await firstValueFrom(
          this.limitService.getAllWorkersBreakdown()
        );
        const importedWorkers = allLimits.filter(w => w.companyName === newCompany.name);
        console.log(`${importedWorkers.length} workers with limits configured`);
      }

    } catch (error) {
      console.error('Import workflow failed:', error);
    }
  }
}
```

### Workflow: Validate Before Billing

```typescript
checkWorkerLimitBeforeBilling(workerEmail: string, billingAmount: number) {
  // 1. Get worker
  this.workerService.getWorkerByEmail(workerEmail)
    .pipe(
      // 2. Get detailed breakdown
      switchMap(worker => 
        this.limitService.getWorkerBreakdownById(worker.id).pipe(
          map(breakdown => ({ worker, breakdown }))
        )
      ),
      // 3. Validate amount
      switchMap(({ worker, breakdown }) =>
        this.limitService.validateBillingAmountForWorker(worker.id, billingAmount).pipe(
          map(validation => ({ worker, breakdown, validation }))
        )
      )
    )
    .subscribe({
      next: ({ worker, breakdown, validation }) => {
        console.log(`Worker: ${worker.name}`);
        console.log(`Effective Limit: $${breakdown.effectiveLimit} (${breakdown.effectiveLimitScope})`);
        console.log(`Proposed Amount: $${billingAmount}`);
        
        if (validation.isValid) {
          console.log('✅ APPROVED');
          // Process billing
        } else {
          console.log('❌ REJECTED');
          console.log(`Exceeds limit by $${validation.excessAmount}`);
          // Show error to user
        }
      },
      error: (err) => console.error('Limit check failed:', err)
    });
}
```

---

## 5. Error Handling

All services follow the standard HTTP error handling:

```typescript
this.legacyService.getLegacyCompanyById(999)
  .subscribe({
    next: (company) => console.log(company),
    error: (error) => {
      if (error.status === 404) {
        console.error('Company not found');
      } else if (error.status === 401) {
        console.error('Unauthorized - please login');
      } else {
        console.error('Server error:', error.message);
      }
    }
  });
```

---

## 6. TypeScript Types Reference

All types are available from `'../shared/types/api.types'`:

```typescript
import {
  // Legacy types
  LegacyCompanyDto,
  LegacyWorkerDto,
  
  // Pagination
  PaginatedResult,
  
  // Sync
  SyncResult,
  
  // Limits
  WorkerLimitBreakdown,
  LimitValidationResult,
  PrioritySystemDoc,
  PriorityTier,
  PrioritySystemExample
} from './shared/types/api.types';
```

---

## Summary

### New Services Available:

1. **LegacyService** - Browse legacy database
   - `getLegacyCompanies()` - Paginated companies
   - `getLegacyCompanyById()` - Single company
   - `getLegacyWorkers()` - Paginated workers
   - `getLegacyWorkersByCompany()` - Workers by company

2. **SyncService** - Import legacy data
   - `syncAllLegacyData()` - Full migration
   - `syncSingleCompany()` - Incremental import

3. **LimitService** (Updated) - Billing limits
   - `getWorkerBreakdownById()` - Detailed limit info
   - `getWorkerBreakdownByEmail()` - Breakdown by email
   - `validateBillingAmountForWorker()` - Pre-charge validation
   - `getAllWorkersBreakdown()` - Dashboard data
   - `getPrioritySystemDocumentation()` - Help/docs

All services are production-ready with proper error handling, TypeScript types, and comprehensive documentation.
