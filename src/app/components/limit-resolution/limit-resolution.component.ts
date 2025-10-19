import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { LimitService, LimitResult, EffectiveLimitDetails } from '../../infrastructure/services/limit.service';
import { CompanyService } from '../../services/company.service';
import { WorkerService } from '../../services/worker.service';
import { Company, CompanyDto } from '../../domain/entities/company.entity';
import { Worker, WorkerDto } from '../../domain/entities/worker.entity';

@Component({
  selector: 'app-limit-resolution',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatChipsModule,
    MatIconModule,
    MatDividerModule,
    MatTableModule
  ],
  templateUrl: './limit-resolution.component.html',
  styleUrl: './limit-resolution.component.scss'
})
export class LimitResolutionComponent {
  searchType: 'worker-id' | 'worker-email' | 'company-id' | 'company-name' = 'worker-email';
  searchValue = '';
  result: LimitResult | null = null;
  error: string | null = null;
  loading = false;

  companies: CompanyDto[] = [];
  workers: WorkerDto[] = [];

  displayedColumns: string[] = ['scope', 'priority', 'description'];
  priorityData = [
    {
      scope: 'Class',
      priority: '1 (Highest)',
      description: 'If worker is assigned to a class and class has a billing limit, this limit takes precedence over all others'
    },
    {
      scope: 'Worker',
      priority: '2 (Medium)',
      description: 'If worker has an individual billing limit and no class limit applies, this limit is used'
    },
    {
      scope: 'Company',
      priority: '3 (Fallback)',
      description: 'If no class or individual worker limit is set, the company billing limit is used as fallback'
    }
  ];

  constructor(
    private limitService: LimitService,
    private companyService: CompanyService,
    private workerService: WorkerService
  ) {
    this.loadData();
  }

  loadData() {
    this.companyService.getCompanies().subscribe(companies => {
      this.companies = companies;
    });
    
    this.workerService.getWorkers().subscribe(workers => {
      this.workers = workers;
    });
  }

  search() {
    if (!this.searchValue.trim()) {
      this.error = 'Please enter a search value';
      return;
    }

    this.loading = true;
    this.error = null;
    this.result = null;

    let searchObservable;

    switch (this.searchType) {
      case 'worker-id':
        const workerId = parseInt(this.searchValue);
        if (isNaN(workerId)) {
          this.error = 'Worker ID must be a number';
          this.loading = false;
          return;
        }
        searchObservable = this.limitService.getEffectiveLimitByWorkerId(workerId);
        break;

      case 'worker-email':
        searchObservable = this.limitService.getEffectiveLimitByWorkerEmail(this.searchValue);
        break;

      case 'company-id':
        const companyId = parseInt(this.searchValue);
        if (isNaN(companyId)) {
          this.error = 'Company ID must be a number';
          this.loading = false;
          return;
        }
        searchObservable = this.limitService.getLimitByCompanyId(companyId);
        break;

      case 'company-name':
        searchObservable = this.limitService.getLimitByCompanyName(this.searchValue);
        break;

      default:
        this.error = 'Invalid search type';
        this.loading = false;
        return;
    }

    searchObservable.subscribe({
      next: (result) => {
        this.result = result;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.detail || 'An error occurred while searching';
        this.loading = false;
      }
    });
  }

  getScopeChipColor(scope: string): string {
    switch (scope) {
      case 'Class': return 'primary';
      case 'Worker': return 'accent';
      case 'Company': return 'warn';
      default: return '';
    }
  }

  getPriorityLevel(scope: string): number {
    switch (scope) {
      case 'Class': return 1;
      case 'Worker': return 2;
      case 'Company': return 3;
      default: return 0;
    }
  }

  selectCompany(company: CompanyDto) {
    this.searchType = 'company-name';
    this.searchValue = company.name;
  }

  selectWorker(worker: WorkerDto) {
    this.searchType = 'worker-email';
    this.searchValue = worker.email;
  }
}