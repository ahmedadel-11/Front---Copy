import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { RouterModule } from '@angular/router';
import { CompanyService, WorkerService, WorkerClassService } from '../../services';
import { LimitService } from '../../infrastructure/services/limit.service';
import { CompanyDto, WorkerDto, WorkerClassDto } from '../../shared';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatDividerModule,
    RouterModule
  ],
  template: `
    <div class="dashboard-container fade-in">
      <!-- Header Section -->
      <div class="dashboard-header">
        <div class="header-content">
          <h1 class="dashboard-title">Dashboard Overview</h1>
          <p class="dashboard-subtitle">Welcome back! Here's what's happening with your billing system.</p>
        </div>
        <div class="header-actions">
          <button mat-raised-button color="primary" class="action-button">
            <mat-icon>add</mat-icon>
            Quick Add
          </button>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="isLoading" class="loading-container">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Loading dashboard data...</p>
      </div>
      
      <!-- Stats Grid -->
      <div *ngIf="!isLoading" class="stats-grid slide-up">
        <mat-card class="stat-card companies-card" routerLink="/companies">
          <div class="card-background">
            <mat-icon class="background-icon">business</mat-icon>
          </div>
          <div class="card-content">
            <div class="card-header">
              <div class="icon-wrapper companies-icon">
                <mat-icon>business</mat-icon>
              </div>
              <div class="card-info">
                <h3 class="card-title">Companies</h3>
                <p class="card-subtitle">Manage organizations</p>
              </div>
            </div>
            <div class="stat-section">
              <div class="stat-number">{{ companiesCount }}</div>
              <div class="stat-change positive">
                <mat-icon class="trend-icon">trending_up</mat-icon>
                <span>+12%</span>
              </div>
            </div>
            <div class="card-actions">
              <button mat-button class="view-button">
                <span>View All</span>
                <mat-icon>arrow_forward</mat-icon>
              </button>
            </div>
          </div>
        </mat-card>

        <mat-card class="stat-card workers-card" routerLink="/workers">
          <div class="card-background">
            <mat-icon class="background-icon">people</mat-icon>
          </div>
          <div class="card-content">
            <div class="card-header">
              <div class="icon-wrapper workers-icon">
                <mat-icon>people</mat-icon>
              </div>
              <div class="card-info">
                <h3 class="card-title">Workers</h3>
                <p class="card-subtitle">Employee management</p>
              </div>
            </div>
            <div class="stat-section">
              <div class="stat-number">{{ workersCount }}</div>
              <div class="stat-change positive">
                <mat-icon class="trend-icon">trending_up</mat-icon>
                <span>+8%</span>
              </div>
            </div>
            <div class="card-actions">
              <button mat-button class="view-button">
                <span>View All</span>
                <mat-icon>arrow_forward</mat-icon>
              </button>
            </div>
          </div>
        </mat-card>

        <mat-card class="stat-card classes-card" routerLink="/worker-classes">
          <div class="card-background">
            <mat-icon class="background-icon">category</mat-icon>
          </div>
          <div class="card-content">
            <div class="card-header">
              <div class="icon-wrapper classes-icon">
                <mat-icon>category</mat-icon>
              </div>
              <div class="card-info">
                <h3 class="card-title">Worker Classes</h3>
                <p class="card-subtitle">Job classifications</p>
              </div>
            </div>
            <div class="stat-section">
              <div class="stat-number">{{ workerClassesCount }}</div>
              <div class="stat-change neutral">
                <mat-icon class="trend-icon">trending_flat</mat-icon>
                <span>0%</span>
              </div>
            </div>
            <div class="card-actions">
              <button mat-button class="view-button">
                <span>View All</span>
                <mat-icon>arrow_forward</mat-icon>
              </button>
            </div>
          </div>
        </mat-card>

        <mat-card class="stat-card limits-card" routerLink="/limit-resolution">
          <div class="card-background">
            <mat-icon class="background-icon">account_balance</mat-icon>
          </div>
          <div class="card-content">
            <div class="card-header">
              <div class="icon-wrapper limits-icon">
                <mat-icon>account_balance</mat-icon>
              </div>
              <div class="card-info">
                <h3 class="card-title">Billing Limits</h3>
                <p class="card-subtitle">Financial controls</p>
              </div>
            </div>
            <div class="stat-section">
              <div class="stat-number">{{ limitsCount }}</div>
              <div class="stat-change negative">
                <mat-icon class="trend-icon">trending_down</mat-icon>
                <span>-3%</span>
              </div>
            </div>
            <div class="card-actions">
              <button mat-button class="view-button">
                <span>View All</span>
                <mat-icon>arrow_forward</mat-icon>
              </button>
            </div>
          </div>
        </mat-card>
      </div>

      <!-- Priority System Overview -->
      <div *ngIf="!isLoading" class="priority-section slide-up">
        <mat-card class="priority-card">
          <div class="priority-header">
            <div class="section-title">
              <mat-icon class="section-icon">analytics</mat-icon>
              <h2>3-Tier Billing Limit Priority System</h2>
            </div>
            <button mat-button routerLink="/limit-resolution" class="explore-button">
              <span>Explore Limits</span>
              <mat-icon>launch</mat-icon>
            </button>
          </div>
          
          <div class="priority-grid">
            <div *ngFor="let tier of prioritySystemData" class="priority-tier">
              <div class="tier-header">
                <mat-icon [class]="tier.scope.toLowerCase() + '-icon'">{{tier.icon}}</mat-icon>
                <h3>{{tier.scope}} Level</h3>
                <mat-chip [color]="tier.color" selected>Priority {{tier.priority}}</mat-chip>
              </div>
              <p class="tier-description">{{tier.description}}</p>
              <div class="tier-stats">
                <div *ngIf="tier.scope === 'Class'" class="stat-item">
                  <span class="stat-value">{{getWorkersWithClassLimits()}}</span>
                  <span class="stat-label">Workers with Class Limits</span>
                </div>
                <div *ngIf="tier.scope === 'Worker'" class="stat-item">
                  <span class="stat-value">{{getWorkersWithIndividualLimits()}}</span>
                  <span class="stat-label">Workers with Individual Limits</span>
                </div>
                <div *ngIf="tier.scope === 'Company'" class="stat-item">
                  <span class="stat-value">{{getWorkersWithCompanyLimitsOnly()}}</span>
                  <span class="stat-label">Workers using Company Limits</span>
                </div>
              </div>
            </div>
          </div>
          
          <mat-divider></mat-divider>
          
          <div class="summary-stats">
            <div class="summary-item">
              <h4>Total Billing Capacity</h4>
              <span class="summary-value">{{getTotalBillingLimit() | currency}}</span>
            </div>
            <div class="summary-item">
              <h4>Average Company Limit</h4>
              <span class="summary-value">{{getAverageBillingLimit() | currency}}</span>
            </div>
            <div class="summary-item">
              <h4>System Coverage</h4>
              <span class="summary-value">{{workersCount}} Workers</span>
            </div>
          </div>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0;
    }

    /* Header Section */
    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      padding: 24px;
      background: linear-gradient(135deg, var(--surface-color) 0%, var(--neutral-50) 100%);
      border-radius: var(--border-radius-lg);
      box-shadow: var(--card-shadow);
    }

    .header-content h1 {
      margin: 0 0 8px 0;
      font-size: 2.25rem;
      font-weight: 700;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .dashboard-subtitle {
      margin: 0;
      color: #64748b;
      font-size: 1.1rem;
    }

    .action-button {
      padding: 12px 24px;
      border-radius: var(--border-radius);
      font-weight: 600;
      text-transform: none;
      box-shadow: var(--card-shadow);
      transition: var(--transition);
    }

    .action-button:hover {
      box-shadow: var(--card-shadow-hover);
      transform: translateY(-2px);
    }

    /* Loading State */
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px 20px;
      color: #64748b;
    }

    .loading-container p {
      margin-top: 16px;
      font-size: 1.1rem;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 24px;
      padding: 0 24px 24px;
    }

    /* Enhanced Stat Cards */
    .stat-card {
      position: relative;
      min-height: 200px;
      cursor: pointer;
      overflow: hidden;
      transition: var(--transition);
      border: 1px solid transparent;
    }

    .stat-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--card-shadow-hover);
      border-color: rgba(59, 130, 246, 0.2);
    }

    .card-background {
      position: absolute;
      top: -20px;
      right: -20px;
      opacity: 0.05;
      z-index: 1;
    }

    .background-icon {
      font-size: 120px;
      width: 120px;
      height: 120px;
    }

    .card-content {
      position: relative;
      z-index: 2;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 24px;
    }

    /* Card Header */
    .card-header {
      display: flex;
      align-items: flex-start;
      gap: 16px;
      margin-bottom: 20px;
    }

    .icon-wrapper {
      width: 48px;
      height: 48px;
      border-radius: var(--border-radius);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: var(--card-shadow);
    }

    .companies-icon {
      background: linear-gradient(135deg, var(--primary-surface) 0%, var(--primary-light) 20%);
      color: var(--primary-dark);
    }

    .workers-icon {
      background: linear-gradient(135deg, var(--accent-emerald-surface) 0%, var(--accent-emerald-light) 20%);
      color: var(--accent-emerald-dark);
    }

    .classes-icon {
      background: linear-gradient(135deg, var(--accent-amber-surface) 0%, var(--accent-amber-light) 20%);
      color: var(--accent-amber-dark);
    }

    .limits-icon {
      background: linear-gradient(135deg, var(--secondary-surface) 0%, var(--secondary-light) 20%);
      color: var(--secondary-dark);
    }

    .card-info h3 {
      margin: 0 0 4px 0;
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--primary-dark);
    }

    .card-subtitle {
      margin: 0;
      font-size: 0.875rem;
      color: #64748b;
    }

    /* Stat Section */
    .stat-section {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      flex: 1;
    }

    .stat-number {
      font-size: 3rem;
      font-weight: 800;
      color: var(--primary-color);
      line-height: 1;
    }

    .stat-change {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 0.875rem;
      font-weight: 600;
      padding: 4px 8px;
      border-radius: 12px;
    }

    .stat-change.positive {
      background: rgba(16, 185, 129, 0.1);
      color: var(--accent-emerald-dark);
    }

    .stat-change.negative {
      background: rgba(239, 68, 68, 0.1);
      color: var(--accent-rose-dark);
    }

    .stat-change.neutral {
      background: rgba(107, 114, 128, 0.1);
      color: var(--neutral-600);
    }

    .trend-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    /* Card Actions */
    .card-actions {
      margin-top: auto;
    }

    .view-button {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      color: var(--primary-color);
      font-weight: 600;
      border: 1px solid rgba(59, 130, 246, 0.2);
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    .view-button:hover {
      background: rgba(59, 130, 246, 0.05);
      border-color: rgba(59, 130, 246, 0.3);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .dashboard-header {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }

      .stats-grid {
        grid-template-columns: 1fr;
        gap: 16px;
        padding: 0 16px 16px;
      }

      .stat-number {
        font-size: 2.5rem;
      }
    }

    @media (max-width: 480px) {
      .dashboard-header {
        padding: 16px;
      }

      .card-content {
        padding: 20px;
      }

      .header-content h1 {
        font-size: 1.875rem;
      }

      .dashboard-subtitle {
        font-size: 1rem;
      }
    }

    /* Priority System Section */
    .priority-section {
      padding: 24px;
      margin-top: 32px;
    }

    .priority-card {
      padding: 0;
      overflow: hidden;
    }

    .priority-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      background: var(--gradient-primary);
      color: white;
    }

    .section-title {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .section-title h2 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .section-icon {
      font-size: 2rem;
      width: 2rem;
      height: 2rem;
    }

    .explore-button {
      color: white;
      border: 2px solid rgba(255, 255, 255, 0.3);
      padding: 8px 16px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }

    .explore-button:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.6);
    }

    .priority-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      padding: 24px;
    }

    .priority-tier {
      border: 2px solid var(--border-color);
      border-radius: 12px;
      padding: 20px;
      background: linear-gradient(135deg, #f8f9ff 0%, #ffffff 100%);
      transition: var(--transition);
    }

    .priority-tier:hover {
      transform: translateY(-4px);
      box-shadow: var(--card-shadow-hover);
      border-color: var(--primary-color);
    }

    .tier-header {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      margin-bottom: 16px;
    }

    .tier-header mat-icon {
      font-size: 2.5rem;
      width: 2.5rem;
      height: 2.5rem;
      margin-bottom: 8px;
      color: var(--primary-color);
    }

    .tier-header h3 {
      margin: 8px 0;
      color: var(--text-primary);
      font-weight: 600;
    }

    .tier-description {
      text-align: center;
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 20px;
    }

    .tier-stats {
      border-top: 1px solid var(--border-color);
      padding-top: 16px;
    }

    .stat-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 8px;
    }

    .stat-value {
      font-size: 1.25rem;
      font-weight: bold;
      color: var(--primary-color);
    }

    .stat-label {
      color: var(--text-secondary);
      font-size: 0.875rem;
    }

    .summary-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 24px;
      padding: 24px;
      background: #f8f9ff;
    }

    .summary-item {
      text-align: center;
    }

    .summary-item h4 {
      margin: 0 0 8px 0;
      color: var(--text-primary);
      font-weight: 500;
      font-size: 0.875rem;
    }

    .summary-value {
      font-size: 1.5rem;
      font-weight: bold;
      color: var(--primary-color);
    }

    @media (max-width: 768px) {
      .priority-section {
        padding: 15px;
      }

      .priority-header {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }

      .section-title h2 {
        font-size: 1.25rem;
      }

      .priority-grid {
        grid-template-columns: 1fr;
        padding: 20px;
      }

      .summary-stats {
        grid-template-columns: 1fr;
        gap: 16px;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  companiesCount = 0;
  workersCount = 0;
  workerClassesCount = 0;
  limitsCount = 0;
  isLoading = true;

  // Additional data for enhanced dashboard
  companies: CompanyDto[] = [];
  workers: WorkerDto[] = [];
  workerClasses: WorkerClassDto[] = [];
  
  // Priority system data
  prioritySystemData = [
    {
      scope: 'Class',
      priority: 1,
      description: 'Worker Class limits take highest priority',
      icon: 'group_work',
      color: 'primary'
    },
    {
      scope: 'Worker',
      priority: 2,
      description: 'Individual worker limits take medium priority',
      icon: 'person',
      color: 'accent'
    },
    {
      scope: 'Company',
      priority: 3,
      description: 'Company limits serve as fallback',
      icon: 'business',
      color: 'warn'
    }
  ];

  constructor(
    private companyService: CompanyService,
    private workerService: WorkerService,
    private workerClassService: WorkerClassService,
    private limitService: LimitService
  ) {}

  ngOnInit() {
    this.loadStats();
  }

  private loadStats() {
    this.isLoading = true;
    
    // Load companies
    this.companyService.getCompanies().subscribe({
      next: (companies) => {
        this.companies = companies;
        this.companiesCount = companies.length;
        this.checkLoadingComplete();
      },
      error: (error) => {
        console.error('Error loading companies:', error);
        this.checkLoadingComplete();
      }
    });

    // Load workers
    this.workerService.getWorkers().subscribe({
      next: (workers) => {
        this.workers = workers;
        this.workersCount = workers.length;
        this.checkLoadingComplete();
      },
      error: (error) => {
        console.error('Error loading workers:', error);
        this.checkLoadingComplete();
      }
    });

    // Load worker classes
    this.workerClassService.getWorkerClasses().subscribe({
      next: (classes) => {
        this.workerClasses = classes;
        this.workerClassesCount = classes.length;
        this.checkLoadingComplete();
      },
      error: (error) => {
        console.error('Error loading worker classes:', error);
        this.checkLoadingComplete();
      }
    });

    // Load limits
    this.limitService.getAllLimits().subscribe({
      next: (limits: any[]) => {
        this.limitsCount = limits.length;
        this.checkLoadingComplete();
      },
      error: (error: any) => {
        console.error('Error loading limits:', error);
        this.checkLoadingComplete();
      }
    });
  }

  private checkLoadingComplete() {
    // Simple way to check if all calls are done - you might want to use forkJoin instead
    setTimeout(() => {
      this.isLoading = false;
    }, 500);
  }

  // Helper methods for enhanced dashboard
  getWorkersWithClassLimits(): number {
    return this.workers.filter(worker => 
      worker.workerClassId && 
      this.workerClasses.find(wc => wc.id === worker.workerClassId)?.billingLimit
    ).length;
  }

  getWorkersWithIndividualLimits(): number {
    return this.workers.filter(worker => worker.billingLimit).length;
  }

  getWorkersWithCompanyLimitsOnly(): number {
    return this.workers.filter(worker => 
      !worker.billingLimit && 
      (!worker.workerClassId || !this.workerClasses.find(wc => wc.id === worker.workerClassId)?.billingLimit)
    ).length;
  }

  getTotalBillingLimit(): number {
    return this.companies.reduce((sum, company) => sum + (company.billingLimit || 0), 0);
  }

  getAverageBillingLimit(): number {
    const total = this.getTotalBillingLimit();
    return this.companiesCount > 0 ? total / this.companiesCount : 0;
  }
}