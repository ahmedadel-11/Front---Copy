# Quick Reference: New API Services

## Import Services

```typescript
import { LegacyService, SyncService, LimitService } from './services';
```

## LegacyService - Quick Reference

```typescript
// Browse companies (paginated)
legacyService.getLegacyCompanies(search?, pageNumber, pageSize)
  → Observable<PaginatedResult<LegacyCompanyDto>>

// Get single company
legacyService.getLegacyCompanyById(customerId)
  → Observable<LegacyCompanyDto>

// Browse workers (paginated, filtered)
legacyService.getLegacyWorkers(customerId?, email?, includeBlocked, pageNumber, pageSize)
  → Observable<PaginatedResult<LegacyWorkerDto>>

// Get workers by company
legacyService.getLegacyWorkersByCompany(customerId, includeBlocked, pageNumber, pageSize)
  → Observable<PaginatedResult<LegacyWorkerDto>>
```

## SyncService - Quick Reference

```typescript
// Full migration
syncService.syncAllLegacyData()
  → Observable<SyncResult>

// Single company import
syncService.syncSingleCompany(companyId)
  → Observable<SyncResult>
```

## LimitService - New Methods

```typescript
// Get breakdown by ID
limitService.getWorkerBreakdownById(workerId)
  → Observable<WorkerLimitBreakdown>

// Get breakdown by email
limitService.getWorkerBreakdownByEmail(email)
  → Observable<WorkerLimitBreakdown>

// Validate billing amount
limitService.validateBillingAmountForWorker(workerId, amount)
  → Observable<LimitValidationResult>

// Get all workers breakdown (for dashboard)
limitService.getAllWorkersBreakdown()
  → Observable<WorkerLimitBreakdown[]>

// Get priority system docs
limitService.getPrioritySystemDocumentation()
  → Observable<PrioritySystemDoc>
```

## Common Patterns

### Pattern 1: Search Legacy + Import

```typescript
// 1. Search
this.legacyService.getLegacyCompanies('term').subscribe(result => {
  // Display companies
});

// 2. Import selected
this.syncService.syncSingleCompany(selectedId).subscribe(result => {
  console.log(`Imported ${result.workersCreated} workers`);
});
```

### Pattern 2: Validate Before Charge

```typescript
this.limitService.validateBillingAmountForWorker(workerId, amount)
  .subscribe(validation => {
    if (validation.isValid) {
      // Process charge
    } else {
      alert(`Exceeds by $${validation.excessAmount}`);
    }
  });
```

### Pattern 3: Show Limit Details

```typescript
this.limitService.getWorkerBreakdownById(workerId)
  .subscribe(breakdown => {
    console.log(`${breakdown.workerName}: $${breakdown.effectiveLimit}`);
    console.log(`Source: ${breakdown.effectiveLimitScope}`);
    console.log(breakdown.priorityExplanation);
  });
```

## Type Definitions

```typescript
interface PaginatedResult<T> {
  data: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

interface WorkerLimitBreakdown {
  workerId: number;
  workerName: string;
  workerEmail: string;
  workerIndividualLimit: number | null;
  workerClassLimit: number | null;
  workerClassName: string | null;
  companyLimit: number;
  companyName: string;
  effectiveLimit: number;
  effectiveLimitScope: 'Class' | 'Worker' | 'Company';
  effectiveLimitSource: string;
  priorityExplanation: string;
}

interface LimitValidationResult {
  isValid: boolean;
  message: string;
  effectiveLimit: number | null;
  proposedAmount: number;
  excessAmount: number;
}

interface SyncResult {
  companiesCreated: number;
  companiesUpdated: number;
  workersCreated: number;
  workersUpdated: number;
}
```

## Icons for UI

- Class Limit: 👥
- Worker Limit: 👤
- Company Limit: 🏢
- Valid: ✅
- Invalid: ❌
- Info: ℹ️

## Files Modified/Created

✅ `src/app/services/legacy.service.ts` - NEW
✅ `src/app/services/sync.service.ts` - NEW
✅ `src/app/infrastructure/services/limit.service.ts` - UPDATED
✅ `src/app/shared/types/api.types.ts` - UPDATED
✅ `src/app/services/index.ts` - UPDATED

## Documentation Files

📖 `NEW_SERVICES_USAGE_GUIDE.md` - Comprehensive examples
📖 `API_INTEGRATION_SUMMARY.md` - Implementation summary
📖 `API_Documentation_Frontend.md` - Full API reference
