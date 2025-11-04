import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { CompanyService, SearchService } from '../../services';
import { CompanyDto, CreateCompanyDto, UpdateCompanyDto } from '../../shared';
import { SearchCriteria, SearchResult } from '../../services/search.service';
import { AdvancedSearchComponent, SearchFieldConfig } from '../shared/advanced-search.component';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-companies',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatSnackBarModule,
    MatTooltipModule,
    MatPaginatorModule,
    MatSelectModule,
    AdvancedSearchComponent
  ],
  template: `
    <div class="companies-container">
      <div class="header">
        <h1>Companies</h1>
        <button mat-raised-button color="primary" (click)="openDialog()">
          <mat-icon>add</mat-icon>
          Add Company
        </button>
      </div>

      <!-- Advanced Search Component -->
      <app-advanced-search
        [searchFields]="searchFields"
        [suggestions]="searchSuggestions"
        placeholder="Search companies by name, billing limit..."
        (searchChange)="onSearchChange($event)"
        (suggestionRequested)="onSuggestionRequested($event)">
      </app-advanced-search>

      <mat-card class="data-table-card scale-in">
        <mat-card-header class="table-header">
          <mat-card-title class="table-title">
            <mat-icon class="title-icon">business</mat-icon>
            Companies Directory
          </mat-card-title>
          <mat-card-subtitle class="table-subtitle">
            Manage your business partners and clients
          </mat-card-subtitle>
        </mat-card-header>
        
        <div class="table-container">
          <mat-table [dataSource]="filteredCompanies" class="enhanced-table companies-table">
            <ng-container matColumnDef="id">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">tag</mat-icon>
                  <span class="column-title">ID</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let company" class="data-cell">
                <div class="id-badge">
                  #{{ company.id }}
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="name">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">business_center</mat-icon>
                  <span class="column-title">Company Name</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let company" class="data-cell">
                <div class="cell-content primary-text">
                  {{ company.name }}
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="billingLimit">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">attach_money</mat-icon>
                  <span class="column-title">Billing Limit</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let company" class="data-cell">
                <div class="limit-badge" *ngIf="company.billingLimit; else noLimit">
                  <mat-icon class="limit-icon">payments</mat-icon>
                  <span class="limit-amount">\${{ company.billingLimit | number:'1.2-2' }}</span>
                </div>
                <ng-template #noLimit>
                  <div class="no-limit-badge">
                    <mat-icon class="no-limit-icon">all_inclusive</mat-icon>
                    <span>No Limit</span>
                  </div>
                </ng-template>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="workerCount">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">people</mat-icon>
                  <span class="column-title">Workers</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let company" class="data-cell">
                <div class="count-badge" 
                     [class.clickable]="company.workerCount > 0"
                     (click)="company.workerCount > 0 && viewCompanyWorkers(company)"
                     [matTooltip]="company.workerCount > 0 ? 'Click to view workers' : 'No workers'">
                  <mat-icon class="count-icon">person</mat-icon>
                  <span class="count-number">{{ company.workerCount }}</span>
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="actions">
              <mat-header-cell *matHeaderCellDef class="header-cell actions-header">
                <div class="header-content">
                  <mat-icon class="column-icon">settings</mat-icon>
                  <span class="column-title">Actions</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let company" class="data-cell actions-cell">
                <div class="action-buttons">
                  <button mat-icon-button class="action-btn view-btn" 
                          (click)="viewCompanyWorkers(company)"
                          matTooltip="View Workers ({{company.workerCount}})"
                          [disabled]="company.workerCount === 0">
                    <mat-icon>groups</mat-icon>
                  </button>
                  <button mat-icon-button class="action-btn edit-btn" 
                          (click)="editCompany(company)"
                          matTooltip="Edit Company">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button class="action-btn delete-btn" 
                          color="warn" 
                          (click)="deleteCompany(company.id)"
                          matTooltip="Delete Company">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </mat-cell>
            </ng-container>

            <mat-header-row *matHeaderRowDef="displayedColumns" class="table-header-row"></mat-header-row>
            <mat-row *matRowDef="let row; columns: displayedColumns;" class="table-data-row"></mat-row>
          </mat-table>
          
          <!-- Pagination Controls -->
          <div class="pagination-controls" *ngIf="totalPages > 0">
            <div class="pagination-info">
              <div class="page-size-selector">
                <mat-form-field appearance="outline" class="page-size-field">
                  <mat-label>Items per page</mat-label>
                  <mat-select [(value)]="pageSize" (selectionChange)="onPageSizeChange()">
                    <mat-option [value]="10">10</mat-option>
                    <mat-option [value]="20">20</mat-option>
                    <mat-option [value]="50">50</mat-option>
                    <mat-option [value]="100">100</mat-option>
                  </mat-select>
                </mat-form-field>
              </div>
              <span class="page-info">
                Page {{ currentPage }} of {{ totalPages }}
              </span>
              <span class="total-info">
                ({{ totalCount }} total companies)
              </span>
            </div>
            
            <div class="pagination-buttons">
              <button mat-icon-button 
                      [disabled]="!hasPreviousPage" 
                      (click)="goToFirstPage()"
                      matTooltip="First Page">
                <mat-icon>first_page</mat-icon>
              </button>
              
              <button mat-icon-button 
                      [disabled]="!hasPreviousPage" 
                      (click)="previousPage()"
                      matTooltip="Previous Page">
                <mat-icon>chevron_left</mat-icon>
              </button>
              
              <div class="page-numbers">
                <button mat-button 
                        *ngFor="let page of getPageNumbers()"
                        [class.active]="page === currentPage"
                        (click)="goToPage(page)">
                  {{ page }}
                </button>
              </div>
              
              <button mat-icon-button 
                      [disabled]="!hasNextPage" 
                      (click)="nextPage()"
                      matTooltip="Next Page">
                <mat-icon>chevron_right</mat-icon>
              </button>
              
              <button mat-icon-button 
                      [disabled]="!hasNextPage" 
                      (click)="goToLastPage()"
                      matTooltip="Last Page">
                <mat-icon>last_page</mat-icon>
              </button>
            </div>
          </div>
          
          <!-- Search Results Summary -->
          <div class="search-results-summary" *ngIf="totalCount > 0">
            <span class="results-text">
              Showing {{filteredCompanies.length}} of {{totalCount}} companies
            </span>
            <span *ngIf="currentSearchTerm" class="filtered-text">
              - Search: "{{currentSearchTerm}}"
            </span>
          </div>
        </div>
      </mat-card>

      <!-- Add/Edit Form -->
      <mat-card *ngIf="showForm" class="form-card">
        <mat-card-header>
          <mat-card-title>{{ editingCompany ? 'Edit Company' : 'Add New Company' }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="companyForm" (ngSubmit)="saveCompany()">
            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Name</mat-label>
                <input matInput formControlName="name" required>
                <mat-error *ngIf="companyForm.get('name')?.hasError('required')">
                  Name is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Billing Limit</mat-label>
                <input matInput type="number" step="0.01" formControlName="billingLimit">
                <mat-hint>Leave empty for no limit</mat-hint>
                <mat-error *ngIf="companyForm.get('billingLimit')?.hasError('min')">
                  Billing limit must be greater than 0
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-actions">
              <button type="button" mat-button (click)="cancelForm()">Cancel</button>
              <button type="submit" mat-raised-button color="primary" [disabled]="companyForm.invalid">
                {{ editingCompany ? 'Update' : 'Save' }}
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .companies-container {
      padding: 24px;
      background: var(--surface-background);
      min-height: 100vh;
      background: linear-gradient(135deg, var(--neutral-50) 0%, var(--neutral-100) 50%, var(--neutral-50) 100%);
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      padding: 0 8px;
      background: var(--surface-color);
      border-radius: var(--border-radius-lg);
      padding: 20px 24px;
      box-shadow: var(--card-shadow);
      border: 1px solid var(--neutral-200);
    }

    .header h1 {
      margin: 0;
      font-size: 2rem;
      font-weight: 700;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: flex;
      align-items: center;
      gap: 12px;
    }

    /* Enhanced Table Card */
    .data-table-card {
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      margin-bottom: 24px;
    }

    .table-header {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
      color: white !important;
      padding: 20px 24px 16px;
      border-radius: var(--border-radius) var(--border-radius) 0 0;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .table-title {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 1.5rem;
      font-weight: 600;
      margin: 0;
      color: white !important;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
    }

    .title-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .table-subtitle {
      margin: 8px 0 0 40px;
      font-size: 0.95rem;
      opacity: 0.9;
      color: white !important;
    }

    .table-container {
      overflow-x: auto;
    }

    /* Enhanced Table Styling */
    .enhanced-table {
      width: 100%;
      background: white;
    }

    .header-cell {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%) !important;
      border-bottom: 2px solid var(--primary-dark);
      font-weight: 600;
      color: white !important;
      padding: 16px 12px !important;
      position: sticky;
      top: 0;
      z-index: 10;
    }

    .header-content {
      display: flex;
      align-items: center;
      gap: 8px;
      color: white !important;
    }

    .column-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      color: rgba(255, 255, 255, 0.9) !important;
    }

    .column-title {
      font-weight: 600;
      font-size: 0.875rem;
      letter-spacing: 0.025em;
      color: white !important;
    }

    .data-cell {
      padding: 16px 12px !important;
      border-bottom: 1px solid var(--neutral-100);
      vertical-align: top;
    }

    .cell-content {
      line-height: 1.5;
    }

    .primary-text {
      font-weight: 600;
      color: #1e293b;
      font-size: 0.95rem;
    }

    .secondary-text {
      color: #64748b;
      font-size: 0.875rem;
      max-width: 200px;
      word-wrap: break-word;
    }

    .contact-link {
      color: #3b82f6;
      text-decoration: none;
      transition: color 0.2s;
      font-size: 0.875rem;
    }

    .contact-link:hover {
      color: #1d4ed8;
      text-decoration: underline;
    }

    /* ID Badge Styling */
    .id-badge {
      display: inline-flex;
      align-items: center;
      padding: 6px 12px;
      border-radius: 8px;
      background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
      color: white;
      font-weight: 700;
      font-size: 0.875rem;
      font-family: 'Courier New', monospace;
      letter-spacing: 0.5px;
      box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);
    }

    /* Limit Badge Styling */
    .limit-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 24px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      font-weight: 600;
      box-shadow: 0 2px 4px rgba(16, 185, 129, 0.2);
    }

    .no-limit-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 24px;
      background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
      color: white;
      font-weight: 600;
      box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);
    }

    .limit-icon, .no-limit-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .limit-amount {
      font-size: 1rem;
      font-weight: 700;
    }

    /* Count Badge Styling */
    .count-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border-radius: 24px;
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
      color: white;
      font-weight: 600;
      box-shadow: 0 2px 4px rgba(245, 158, 11, 0.2);
      transition: all 0.2s;
    }

    .count-badge.clickable {
      cursor: pointer;
    }

    .count-badge.clickable:hover {
      transform: translateY(-2px) scale(1.05);
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.4);
      background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    }

    .count-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .count-number {
      font-size: 1rem;
      font-weight: 700;
    }

    /* Action Buttons */
    .actions-header {
      text-align: center;
      width: 120px;
    }

    .actions-cell {
      text-align: center;
      width: 120px;
    }

    .action-buttons {
      display: flex;
      justify-content: center;
      gap: 4px;
    }

    .action-btn {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      transition: all 0.2s;
    }

    .view-btn {
      color: #2563eb;
      background: rgba(37, 99, 235, 0.1);
    }

    .view-btn:hover:not(:disabled) {
      background: rgba(37, 99, 235, 0.2);
      transform: translateY(-1px);
    }

    .view-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .edit-btn {
      color: #059669;
      background: rgba(5, 150, 105, 0.1);
    }

    .edit-btn:hover {
      background: rgba(5, 150, 105, 0.2);
      transform: translateY(-1px);
    }

    .delete-btn {
      color: #dc2626;
      background: rgba(220, 38, 38, 0.1);
    }

    .delete-btn:hover {
      background: rgba(220, 38, 38, 0.2);
      transform: translateY(-1px);
    }

    /* Table Row Styling */
    .table-header-row {
      background: var(--neutral-50);
    }

    .table-data-row {
      transition: background-color 0.2s;
    }

    .table-data-row:hover {
      background-color: var(--neutral-50);
    }

    .table-data-row:nth-child(even) {
      background-color: #fefefe;
    }

    /* Form Card */
    .form-card {
      margin-top: 24px;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .form-row {
      margin-bottom: 20px;
    }

    .form-row mat-form-field {
      width: 100%;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--neutral-200);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .companies-container {
        padding: 16px;
      }

      .header {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
      }

      .table-title {
        font-size: 1.25rem;
      }

      .title-icon {
        font-size: 24px;
        width: 24px;
        height: 24px;
      }

      .column-icon {
        display: none;
      }

      .secondary-text {
        max-width: 150px;
      }
    }

    /* Pagination Controls */
    .pagination-controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 24px;
      border-top: 1px solid var(--neutral-200);
      background: var(--neutral-50);
      border-radius: 0 0 16px 16px;
    }

    .pagination-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .page-size-selector {
      display: flex;
      align-items: center;
    }

    .page-size-field {
      width: 120px;
      font-size: 0.875rem;
    }

    .page-size-field ::ng-deep .mat-mdc-form-field-infix {
      padding: 8px 0;
      min-height: 40px;
    }

    .page-size-field ::ng-deep .mat-mdc-text-field-wrapper {
      padding: 0 8px;
    }

    .page-info {
      font-weight: 600;
      color: var(--primary-600);
      font-size: 0.95rem;
    }

    .total-info {
      color: var(--neutral-500);
      font-size: 0.875rem;
    }

    .pagination-buttons {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .pagination-buttons button {
      min-width: 40px;
      height: 40px;
    }

    .pagination-buttons button:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .page-numbers {
      display: flex;
      gap: 4px;
      margin: 0 8px;
    }

    .page-numbers button {
      min-width: 40px;
      font-weight: 500;
      border-radius: 8px;
      transition: all 0.2s;
    }

    .page-numbers button.active {
      background: var(--primary-600);
      color: white;
    }

    .page-numbers button:not(.active):hover {
      background: var(--primary-100);
      color: var(--primary-700);
    }
  `]
})
export class CompaniesComponent implements OnInit, OnDestroy {
  companies: CompanyDto[] = [];
  filteredCompanies: CompanyDto[] = [];
  displayedColumns: string[] = ['id', 'name', 'billingLimit', 'workerCount', 'actions'];
  showForm = false;
  editingCompany: CompanyDto | null = null;
  companyForm: FormGroup;

  // Search functionality
  searchFields: SearchFieldConfig[] = [
    { key: 'name', label: 'Company Name', type: 'string', searchable: true },
    { key: 'billingLimit', label: 'Billing Limit', type: 'number', searchable: true },
    { key: 'workerCount', label: 'Worker Count', type: 'number', searchable: false }
  ];
  searchSuggestions: string[] = [];
  searchResult: SearchResult<CompanyDto> = {
    data: [],
    totalCount: 0,
    page: 1,
    pageSize: 10,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false
  };
  
  // Pagination state
  currentPage = 1;
  pageSize = 20;
  totalPages = 0;
  totalCount = 0;
  hasNextPage = false;
  hasPreviousPage = false;
  
  // Server-side search
  currentSearchTerm = '';
  
  private destroy$ = new Subject<void>();

  constructor(
    private companyService: CompanyService,
    private searchService: SearchService,
    private router: Router,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.companyForm = this.fb.group({
      name: ['', Validators.required],
      billingLimit: ['', [Validators.min(0.01)]]
    });
  }

  ngOnInit() {
    this.loadCompanies();
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadCompanies() {
    // Use paginated endpoint with current page and search term (server-side search)
    const searchParam = this.currentSearchTerm.trim() || undefined;
    this.companyService.getCompaniesPaginated(this.currentPage, this.pageSize, searchParam).subscribe({
      next: (result) => {
        this.companies = result.data;
        this.filteredCompanies = result.data;
        
        // Update pagination state
        this.totalPages = result.totalPages;
        this.totalCount = result.totalCount;
        this.hasNextPage = result.hasNextPage;
        this.hasPreviousPage = result.hasPreviousPage;
        
        // Update search suggestions based on loaded data
        this.updateSearchSuggestions();
        
        console.log('Loaded companies:', result.data);
        console.log(`Page ${result.pageNumber} of ${result.totalPages}, Total: ${result.totalCount}`);
        if (searchParam) {
          console.log(`Search: "${searchParam}" - Found ${result.totalCount} results`);
        }
      },
      error: (error) => {
        this.snackBar.open('Error loading companies', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading companies:', error);
      }
    });
  }

  onPageSizeChange() {
    // Reset to first page when changing page size
    this.currentPage = 1;
    this.loadCompanies();
  }

  // Search functionality methods
  onSearchChange(criteria: SearchCriteria) {
    this.performSearch(criteria);
  }

  onSuggestionRequested(searchTerm: string) {
    this.updateSearchSuggestions(searchTerm);
  }

  private performSearch(criteria: SearchCriteria) {
    // Update search term and reset to first page for server-side search
    this.currentSearchTerm = criteria.searchTerm;
    this.currentPage = 1;
    
    // Reload data from backend with search filter
    this.loadCompanies();
  }

  private updateSearchSuggestions(searchTerm?: string) {
    const searchableFields = this.searchFields
      .filter(field => field.searchable && field.type === 'string')
      .map(field => field.key);
    
    this.searchSuggestions = this.searchService.getSearchSuggestions(
      this.companies,
      searchableFields,
      searchTerm || ''
    );
  }

  openDialog() {
    this.showForm = true;
    this.editingCompany = null;
    this.companyForm.reset();
  }

  viewCompanyWorkers(company: CompanyDto) {
    // Navigate to workers page with company filter
    this.router.navigate(['/workers'], {
      queryParams: { companyId: company.id, companyName: company.name }
    });
  }

  editCompany(company: CompanyDto) {
    this.showForm = true;
    this.editingCompany = company;
    this.companyForm.patchValue({
      name: company.name,
      billingLimit: company.billingLimit
    });
  }

  cancelForm() {
    this.showForm = false;
    this.editingCompany = null;
    this.companyForm.reset();
  }

  saveCompany() {
    if (this.companyForm.valid) {
      const formValue = this.companyForm.value;
      const companyData: CreateCompanyDto | UpdateCompanyDto = {
        name: formValue.name,
        billingLimit: formValue.billingLimit || null
      };
      
      if (this.editingCompany) {
        this.companyService.updateCompany(this.editingCompany.id, companyData as UpdateCompanyDto).subscribe({
          next: () => {
            this.snackBar.open('Company updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadCompanies();
            this.cancelForm();
          },
          error: (error) => {
            this.snackBar.open('Error updating company', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating company:', error);
          }
        });
      } else {
        this.companyService.createCompany(companyData as CreateCompanyDto).subscribe({
          next: () => {
            this.snackBar.open('Company created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadCompanies();
            this.cancelForm();
          },
          error: (error) => {
            this.snackBar.open('Error creating company', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating company:', error);
          }
        });
      }
    }
  }

  deleteCompany(id: number) {
    if (confirm('Are you sure you want to delete this company?')) {
      this.companyService.deleteCompany(id).subscribe({
        next: () => {
          this.snackBar.open('Company deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadCompanies();
        },
        error: (error) => {
          this.snackBar.open('Error deleting company', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting company:', error);
        }
      });
    }
  }

  // Pagination methods
  nextPage() {
    if (this.hasNextPage) {
      this.currentPage++;
      this.loadCompanies();
    }
  }

  previousPage() {
    if (this.hasPreviousPage) {
      this.currentPage--;
      this.loadCompanies();
    }
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadCompanies();
    }
  }

  goToFirstPage() {
    this.currentPage = 1;
    this.loadCompanies();
  }

  goToLastPage() {
    this.currentPage = this.totalPages;
    this.loadCompanies();
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxVisible = 5;
    
    if (this.totalPages <= maxVisible) {
      // Show all pages if total is less than max visible
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show current page with 2 pages before and after
      const start = Math.max(1, this.currentPage - 2);
      const end = Math.min(this.totalPages, this.currentPage + 2);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  }
}