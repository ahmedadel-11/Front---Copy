import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Subscription } from 'rxjs';
import { Router, ActivatedRoute } from '@angular/router';
import { WorkerService, CompanyService, WorkerClassService, SearchService } from '../../services';
import { LimitService } from '../../infrastructure/services/limit.service';
import { WorkerDto, CompanyDto, WorkerClassDto, CreateWorkerDto, UpdateWorkerDto } from '../../shared';
import { SearchCriteria, SearchResult } from '../../services/search.service';
import { AdvancedSearchComponent, SearchFieldConfig } from '../shared/advanced-search.component';

@Component({
  selector: 'app-workers',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatTooltipModule,
    AdvancedSearchComponent
  ],
  template: `
    <div class="workers-container">
      <div class="header">
        <h1>Workers</h1>
        <button mat-raised-button color="primary" (click)="openDialog()">
          <mat-icon>add</mat-icon>
          Add Worker
        </button>
      </div>

      <!-- Company Filter Badge -->
      <div class="filter-badge-container" *ngIf="filterCompanyId">
        <div class="filter-badge">
          <mat-icon>business</mat-icon>
          <span>Showing workers from: <strong>{{ filterCompanyName }}</strong></span>
          <button mat-icon-button (click)="clearCompanyFilter()" matTooltip="Clear filter">
            <mat-icon>close</mat-icon>
          </button>
        </div>
      </div>

      <!-- Advanced Search Component -->
      <app-advanced-search
        [searchFields]="searchFields"
        [suggestions]="searchSuggestions"
        placeholder="Search workers by ID, name, email, company..."
        (searchChange)="onSearchChange($event)"
        (suggestionRequested)="onSuggestionRequested($event)">
      </app-advanced-search>

      <!-- Search Results Summary -->
      <div class="search-results" *ngIf="totalCount > 0">
        <div class="results-info">
          <span class="results-text">
            <span *ngIf="isSearching && currentSearchTerm">
              Found {{ totalCount }} workers matching "{{currentSearchTerm}}" (showing {{ filteredWorkers.length }} on page {{ currentPage }})
            </span>
            <span *ngIf="!isSearching && !currentSearchTerm">
              Showing {{ filteredWorkers.length }} of {{ totalCount }} workers
            </span>
          </span>
          <span class="search-badge" *ngIf="isSearching">
            🔍 Searching all workers
          </span>
        </div>
      </div>

      <mat-card class="data-table-card scale-in">
        <mat-card-header class="table-header">
          <mat-card-title class="table-title">
            <mat-icon class="title-icon">people</mat-icon>
            Workers Management
          </mat-card-title>
          <mat-card-subtitle class="table-subtitle">
            Manage your workforce and employee information
          </mat-card-subtitle>
        </mat-card-header>
        
        <div class="table-container">
          <mat-table [dataSource]="filteredWorkers" class="enhanced-table workers-table">
            <ng-container matColumnDef="id">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">tag</mat-icon>
                  <span class="column-title">ID</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let worker" class="data-cell">
                <div class="id-badge">
                  #{{ worker.id }}
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="name">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">person</mat-icon>
                  <span class="column-title">Full Name</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let worker" class="data-cell">
                <div class="cell-content primary-text">
                  {{ worker.name }}
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="email">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">email</mat-icon>
                  <span class="column-title">Email Address</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let worker" class="data-cell">
                <div class="cell-content">
                  <a href="mailto:{{ worker.email }}" class="contact-link">
                    {{ worker.email }}
                  </a>
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="phone">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">attach_money</mat-icon>
                  <span class="column-title">Effective Limit</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let worker" class="data-cell">
                <div class="limit-badge" *ngIf="worker.effectiveLimit; else noLimit" 
                     [matTooltip]="'Source: ' + (worker.effectiveLimitScope || 'Individual') + ' - ' + worker.priorityExplanation">
                  <mat-icon class="limit-icon">payments</mat-icon>
                  <span class="limit-amount">\${{ worker.effectiveLimit | number:'1.2-2' }}</span>
                  <mat-icon *ngIf="worker.effectiveLimitScope" class="scope-icon" 
                            [class.from-class]="worker.effectiveLimitScope === 'Class'"
                            [class.from-worker]="worker.effectiveLimitScope === 'Worker'"
                            [class.from-company]="worker.effectiveLimitScope === 'Company'">
                    {{ worker.effectiveLimitScope === 'Class' ? 'category' : worker.effectiveLimitScope === 'Worker' ? 'person' : 'business' }}
                  </mat-icon>
                </div>
                <ng-template #noLimit>
                  <div class="no-limit-badge">
                    <mat-icon class="no-limit-icon">all_infinite</mat-icon>
                    <span>No Limit</span>
                  </div>
                </ng-template>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="company">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">business</mat-icon>
                  <span class="column-title">Company</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let worker" class="data-cell">
                <div class="cell-content company-badge">
                  <mat-icon class="badge-icon">business_center</mat-icon>
                  {{ worker.companyName }}
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="workerClass">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">work</mat-icon>
                  <span class="column-title">Worker Class</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let worker" class="data-cell">
                <div class="cell-content class-badge">
                  <mat-icon class="badge-icon">engineering</mat-icon>
                  {{ worker.workerClassName }}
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
              <mat-cell *matCellDef="let worker" class="data-cell actions-cell">
                <div class="action-buttons">
                  <button mat-icon-button class="action-btn edit-btn" 
                          (click)="editWorker(worker)"
                          matTooltip="Edit Worker">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button class="action-btn delete-btn" 
                          color="warn" 
                          (click)="deleteWorker(worker.id)"
                          matTooltip="Delete Worker">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </mat-cell>
            </ng-container>

            <mat-header-row *matHeaderRowDef="displayedColumns" class="table-header-row"></mat-header-row>
            <mat-row *matRowDef="let row; columns: displayedColumns;" 
                     class="table-data-row clickable-row" 
                     (click)="navigateToWorkerDetail(row)"
                     matTooltip="Click to view worker details"></mat-row>
          </mat-table>
        </div>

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
            <span class="page-info">Page {{ currentPage }} of {{ totalPages }}</span>
            <span class="total-info">{{ totalCount }} total workers</span>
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
      </mat-card>

      <!-- Add/Edit Form -->
      <mat-card *ngIf="showForm" class="form-card">
        <mat-card-header>
          <mat-card-title>{{ editingWorker ? 'Edit Worker' : 'Add New Worker' }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="workerForm" (ngSubmit)="saveWorker()">
            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Full Name</mat-label>
                <input matInput formControlName="name" required>
                <mat-error *ngIf="workerForm.get('name')?.hasError('required')">
                  Name is required
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Email</mat-label>
                <input matInput type="email" formControlName="email" required>
                <mat-error *ngIf="workerForm.get('email')?.hasError('required')">
                  Email is required
                </mat-error>
                <mat-error *ngIf="workerForm.get('email')?.hasError('email')">
                  Please enter a valid email
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Billing Limit</mat-label>
                <input matInput type="number" step="0.01" formControlName="billingLimit">
                <mat-hint>Leave empty for no limit</mat-hint>
                <mat-error *ngIf="workerForm.get('billingLimit')?.hasError('min')">
                  Billing limit must be greater than 0
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Company</mat-label>
                <mat-select formControlName="companyId" required>
                  <mat-option *ngFor="let company of companies" [value]="company.id">
                    {{ company.name }}
                  </mat-option>
                </mat-select>
                <mat-error *ngIf="workerForm.get('companyId')?.hasError('required')">
                  Company is required
                </mat-error>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Worker Class</mat-label>
                <mat-select formControlName="workerClassId">
                  <mat-option *ngFor="let workerClass of workerClasses" [value]="workerClass.id">
                    {{ workerClass.name }}
                  </mat-option>
                </mat-select>
              </mat-form-field>
            </div>

            <div class="form-actions">
              <button type="button" mat-button (click)="cancelForm()">Cancel</button>
              <button type="submit" mat-raised-button color="primary" [disabled]="workerForm.invalid">
                {{ editingWorker ? 'Update' : 'Save' }}
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .workers-container {
      padding: 24px;
      background: var(--surface-background);
      min-height: 100vh;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding: 0 4px;
    }

    .header h1 {
      margin: 0;
      font-size: 2rem;
      font-weight: 600;
      color: var(--primary-text);
    }

    /* Enhanced Table Card */
    .data-table-card {
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      margin-bottom: 24px;
    }

    .table-header {
      background: linear-gradient(135deg, var(--accent-emerald) 0%, var(--accent-emerald-dark) 100%);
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

    .scope-icon {
      font-size: 14px;
      width: 14px;
      height: 14px;
      margin-left: 4px;
      opacity: 0.9;
    }

    .scope-icon.from-class {
      color: #fbbf24;
    }

    .scope-icon.from-worker {
      color: #60a5fa;
    }

    .scope-icon.from-company {
      color: #a78bfa;
    }

    /* Badge Styling */
    .company-badge, .class-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 500;
      background: #f1f5f9;
      color: #475569;
      border: 1px solid #e2e8f0;
    }

    .company-badge {
      background: rgba(59, 130, 246, 0.1);
      color: #1d4ed8;
      border-color: rgba(59, 130, 246, 0.2);
    }

    .class-badge {
      background: rgba(16, 185, 129, 0.1);
      color: #047857;
      border-color: rgba(16, 185, 129, 0.2);
    }

    .badge-icon {
      font-size: 14px;
      width: 14px;
      height: 14px;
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
      transition: all 0.2s;
    }

    .clickable-row {
      cursor: pointer;
    }

    .clickable-row:hover {
      background-color: rgba(59, 130, 246, 0.08) !important;
      transform: scale(1.01);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .table-data-row:nth-child(even) {
      background-color: #fefefe;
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

    /* Form Card */
    .form-card {
      margin-top: 24px;
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .form-row {
      display: flex;
      gap: 16px;
      margin-bottom: 16px;
    }

    .form-row mat-form-field {
      flex: 1;
    }

    .form-actions {
      display: flex;
      gap: 12px;
      justify-content: flex-end;
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--neutral-200);
    }

    /* Search Results Display */
    .search-results {
      padding: 12px 24px;
      background: var(--primary-50);
      border-radius: 8px;
      margin-bottom: 16px;
    }

    .results-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .results-text {
      font-weight: 500;
      color: var(--primary-700);
      font-size: 0.95rem;
    }

    .page-context {
      color: var(--neutral-600);
      font-size: 0.875rem;
      font-style: italic;
    }

    .search-badge {
      display: inline-block;
      padding: 4px 12px;
      background: var(--success-100);
      color: var(--success-700);
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-left: 8px;
    }

    /* Company Filter Badge */
    .filter-badge-container {
      margin-bottom: 16px;
    }

    .filter-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: linear-gradient(135deg, var(--primary-50) 0%, var(--primary-100) 100%);
      border: 2px solid var(--primary-200);
      border-radius: 12px;
      color: var(--primary-700);
      font-size: 0.95rem;
    }

    .filter-badge mat-icon:first-child {
      color: var(--primary-600);
    }

    .filter-badge strong {
      color: var(--primary-800);
    }

    .filter-badge button {
      margin-left: auto;
      width: 32px;
      height: 32px;
      line-height: 32px;
    }

    .filter-badge button mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
      line-height: 18px;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .workers-container {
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

      .form-row {
        flex-direction: column;
        gap: 0;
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
export class WorkersComponent implements OnInit, OnDestroy {
  workers: WorkerDto[] = [];
  filteredWorkers: WorkerDto[] = [];
  companies: CompanyDto[] = [];
  workerClasses: WorkerClassDto[] = [];
  displayedColumns: string[] = ['id', 'name', 'email', 'phone', 'company', 'workerClass', 'actions'];
  showForm = false;
  editingWorker: WorkerDto | null = null;
  workerForm: FormGroup;

  // Pagination properties
  currentPage: number = 1;
  pageSize: number = 20;
  totalPages: number = 0;
  totalCount: number = 0;
  hasNextPage: boolean = false;
  hasPreviousPage: boolean = false;

  // Search across all workers
  currentSearchTerm = '';
  allWorkers: WorkerDto[] = []; // Store all workers for search
  isSearching: boolean = false;

  // Company filter (from navigation)
  filterCompanyId: number | null = null;
  filterCompanyName: string | null = null;

  // Search-related properties
  searchFields: SearchFieldConfig[] = [
    { key: 'id', label: 'ID', type: 'number' },
    { key: 'name', label: 'Name', type: 'string' },
    { key: 'email', label: 'Email', type: 'string' },
    { key: 'companyName', label: 'Company', type: 'string' },
    { key: 'workerClassName', label: 'Worker Class', type: 'string' },
    { key: 'billingLimit', label: 'Billing Limit', type: 'number' }
  ];
  searchSuggestions: string[] = [];
  searchResult: SearchResult<WorkerDto> | null = null;
  private searchSubscription = new Subscription();

  constructor(
    private workerService: WorkerService,
    private companyService: CompanyService,
    private workerClassService: WorkerClassService,
    private searchService: SearchService,
    private limitService: LimitService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.workerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      billingLimit: ['', [Validators.min(0.01)]],
      companyId: ['', Validators.required],
      workerClassId: ['']
    });
  }

  ngOnInit() {
    // Check for company filter from query params
    this.route.queryParams.subscribe(params => {
      if (params['companyId']) {
        this.filterCompanyId = +params['companyId'];
        this.filterCompanyName = params['companyName'] || null;
        console.log(`Filtering workers by company: ${this.filterCompanyName} (ID: ${this.filterCompanyId})`);
      }
    });

    this.loadWorkers();
    this.loadCompanies();
    this.loadWorkerClasses();
  }

  loadWorkers() {
    // If searching, load all workers; otherwise use pagination
    if (this.currentSearchTerm.trim()) {
      this.loadAllWorkersForSearch();
    } else {
      this.loadWorkersPaginated();
    }
  }

  private loadWorkersPaginated() {
    this.isSearching = false;
    this.workerService.getWorkersPaginated(
      this.currentPage, 
      this.pageSize,
      this.filterCompanyId || undefined, // Use company filter if set
      undefined, // email
      undefined, // name - not supported by backend
      false // includeBlocked
    ).subscribe({
      next: (result) => {
        // Update pagination state
        this.totalPages = result.totalPages;
        this.totalCount = result.totalCount;
        this.hasNextPage = result.hasNextPage;
        this.hasPreviousPage = result.hasPreviousPage;
        
        const workers = result.data;
        console.log(`Loaded workers - Page ${result.pageNumber} of ${result.totalPages}, Total: ${result.totalCount}`);
        
        // Get all workers breakdown in one API call (more efficient!)
        this.limitService.getAllWorkersBreakdown().subscribe({
          next: (breakdowns) => {
            // Create a map for quick lookup
            const breakdownMap = new Map(breakdowns.map(b => [b.workerId, b]));
            
            // Merge worker data with breakdown data
            const workersWithLimits = workers.map(worker => {
              const breakdown = breakdownMap.get(worker.id);
              if (breakdown) {
                return {
                  ...worker,
                  effectiveLimit: breakdown.effectiveLimit,
                  effectiveLimitScope: breakdown.effectiveLimitScope,
                  effectiveLimitSource: breakdown.effectiveLimitSource,
                  priorityExplanation: breakdown.priorityExplanation,
                  workerIndividualLimit: breakdown.workerIndividualLimit,
                  workerClassLimit: breakdown.workerClassLimit,
                  companyLimit: breakdown.companyLimit
                };
              }
              return { ...worker, effectiveLimit: worker.billingLimit };
            });
            
            this.workers = workersWithLimits;
            this.filteredWorkers = workersWithLimits;
            console.log('Loaded workers with effective limits:', workersWithLimits);
          },
          error: (error) => {
            console.error('Error loading limit breakdowns:', error);
            this.workers = workers;
            this.filteredWorkers = workers;
          }
        });
      },
      error: (error) => {
        this.snackBar.open('Error loading workers', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading workers:', error);
      }
    });
  }

  private loadAllWorkersForSearch() {
    this.isSearching = true;
    // Load ALL workers (unpaginated) for comprehensive search
    this.workerService.getWorkers().subscribe({
      next: (allWorkers) => {
        console.log(`Loaded all ${allWorkers.length} workers for search`);
        
        // Get all workers breakdown
        this.limitService.getAllWorkersBreakdown().subscribe({
          next: (breakdowns) => {
            const breakdownMap = new Map(breakdowns.map(b => [b.workerId, b]));
            
            const workersWithLimits = allWorkers.map(worker => {
              const breakdown = breakdownMap.get(worker.id);
              if (breakdown) {
                return {
                  ...worker,
                  effectiveLimit: breakdown.effectiveLimit,
                  effectiveLimitScope: breakdown.effectiveLimitScope,
                  effectiveLimitSource: breakdown.effectiveLimitSource,
                  priorityExplanation: breakdown.priorityExplanation,
                  workerIndividualLimit: breakdown.workerIndividualLimit,
                  workerClassLimit: breakdown.workerClassLimit,
                  companyLimit: breakdown.companyLimit
                };
              }
              return { ...worker, effectiveLimit: worker.billingLimit };
            });
            
            // Store all workers for search
            this.allWorkers = workersWithLimits;
            this.totalCount = allWorkers.length;
            
            // Apply search filter
            this.performSearchOnAllWorkers();
          },
          error: (error) => {
            console.error('Error loading limit breakdowns:', error);
            this.allWorkers = allWorkers;
            this.totalCount = allWorkers.length;
            this.performSearchOnAllWorkers();
          }
        });
      },
      error: (error) => {
        this.snackBar.open('Error loading workers for search', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading all workers:', error);
      }
    });
  }

  private performSearchOnAllWorkers() {
    if (!this.currentSearchTerm.trim()) {
      this.workers = this.allWorkers;
      this.filteredWorkers = this.allWorkers;
      return;
    }

    // Search across all workers
    const searchFieldKeys = this.searchFields.map(field => field.key);
    const criteria = {
      searchTerm: this.currentSearchTerm,
      filters: [],
      sortField: '',
      sortDirection: 'asc' as 'asc' | 'desc',
      page: 1,
      pageSize: this.allWorkers.length
    };
    
    this.searchResult = this.searchService.performClientSearch(
      this.allWorkers,
      searchFieldKeys,
      criteria
    );
    
    // Apply client-side pagination to search results
    this.workers = this.searchResult.data;
    this.totalCount = this.searchResult.data.length;
    
    // Calculate pagination for filtered results
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.filteredWorkers = this.searchResult.data.slice(startIndex, endIndex);
    
    this.totalPages = Math.ceil(this.searchResult.data.length / this.pageSize);
    this.hasNextPage = this.currentPage < this.totalPages;
    this.hasPreviousPage = this.currentPage > 1;
    
    console.log(`Search found ${this.searchResult.data.length} workers matching "${this.currentSearchTerm}"`);
    console.log(`Showing page ${this.currentPage} of ${this.totalPages}`);
  }

  loadCompanies() {
    this.companyService.getCompanies().subscribe({
      next: (companies) => {
        this.companies = companies;
      },
      error: (error) => {
        console.error('Error loading companies:', error);
      }
    });
  }

  loadWorkerClasses() {
    this.workerClassService.getWorkerClasses().subscribe({
      next: (workerClasses) => {
        this.workerClasses = workerClasses;
      },
      error: (error) => {
        console.error('Error loading worker classes:', error);
      }
    });
  }

  onPageSizeChange() {
    // Reset to first page when changing page size
    this.currentPage = 1;
    this.loadWorkers();
  }

  clearCompanyFilter() {
    this.filterCompanyId = null;
    this.filterCompanyName = null;
    this.currentPage = 1;
    // Navigate back to workers without query params
    this.router.navigate(['/workers']);
    this.loadWorkers();
  }

  openDialog() {
    this.showForm = true;
    this.editingWorker = null;
    this.workerForm.reset();
  }

  editWorker(worker: WorkerDto) {
    this.showForm = true;
    this.editingWorker = worker;
    this.workerForm.patchValue({
      name: worker.name,
      email: worker.email,
      billingLimit: worker.billingLimit,
      companyId: worker.companyId,
      workerClassId: worker.workerClassId
    });
  }

  cancelForm() {
    this.showForm = false;
    this.editingWorker = null;
    this.workerForm.reset();
  }

  saveWorker() {
    if (this.workerForm.valid) {
      const formValue = this.workerForm.value;
      const workerData: CreateWorkerDto | UpdateWorkerDto = {
        name: formValue.name,
        email: formValue.email,
        billingLimit: formValue.billingLimit || null,
        companyId: formValue.companyId,
        workerClassId: formValue.workerClassId || null
      };
      
      if (this.editingWorker) {
        this.workerService.updateWorker(this.editingWorker.id, workerData as UpdateWorkerDto).subscribe({
          next: () => {
            this.snackBar.open('Worker updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkers();
            this.cancelForm();
          },
          error: (error) => {
            this.snackBar.open('Error updating worker', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating worker:', error);
          }
        });
      } else {
        this.workerService.createWorker(workerData as CreateWorkerDto).subscribe({
          next: () => {
            this.snackBar.open('Worker created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkers();
            this.cancelForm();
          },
          error: (error) => {
            this.snackBar.open('Error creating worker', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating worker:', error);
          }
        });
      }
    }
  }

  navigateToWorkerDetail(worker: WorkerDto) {
    // Navigate to worker detail page
    this.router.navigate(['/workers', worker.id]);
  }

  deleteWorker(id: number) {
    if (confirm('Are you sure you want to delete this worker?')) {
      this.workerService.deleteWorker(id).subscribe({
        next: () => {
          this.snackBar.open('Worker deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadWorkers();
        },
        error: (error) => {
          this.snackBar.open('Error deleting worker', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting worker:', error);
        }
      });
    }
  }

  ngOnDestroy() {
    this.searchSubscription.unsubscribe();
  }

  // Search Methods
  onSearchChange(criteria: SearchCriteria) {
    this.performSearch(criteria);
  }

  onSuggestionRequested(searchTerm: string) {
    this.updateSearchSuggestions(searchTerm);
  }

  private performSearch(criteria: SearchCriteria) {
    this.currentSearchTerm = criteria.searchTerm;
    this.currentPage = 1; // Reset to first page when searching
    
    if (!criteria.searchTerm.trim()) {
      // Clear search - go back to paginated view
      this.isSearching = false;
      this.loadWorkersPaginated();
    } else {
      // Search across ALL workers
      this.loadAllWorkersForSearch();
    }
  }

  private updateSearchSuggestions(searchTerm: string) {
    if (searchTerm.length >= 2) {
      const searchFieldKeys = this.searchFields.map(field => field.key);
      this.searchSuggestions = this.searchService.getSearchSuggestions(
        this.workers,
        searchFieldKeys,
        searchTerm
      );
    } else {
      this.searchSuggestions = [];
    }
  }

  // Pagination Methods
  nextPage() {
    if (this.hasNextPage) {
      this.currentPage++;
      if (this.isSearching) {
        this.performSearchOnAllWorkers(); // Re-apply search with new page
      } else {
        this.loadWorkers();
      }
    }
  }

  previousPage() {
    if (this.hasPreviousPage) {
      this.currentPage--;
      if (this.isSearching) {
        this.performSearchOnAllWorkers(); // Re-apply search with new page
      } else {
        this.loadWorkers();
      }
    }
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      if (this.isSearching) {
        this.performSearchOnAllWorkers(); // Re-apply search with new page
      } else {
        this.loadWorkers();
      }
    }
  }

  goToFirstPage() {
    this.currentPage = 1;
    if (this.isSearching) {
      this.performSearchOnAllWorkers(); // Re-apply search with new page
    } else {
      this.loadWorkers();
    }
  }

  goToLastPage() {
    this.currentPage = this.totalPages;
    if (this.isSearching) {
      this.performSearchOnAllWorkers(); // Re-apply search with new page
    } else {
      this.loadWorkers();
    }
  }

  getPageNumbers(): number[] {
    const pages: number[] = [];
    const maxPagesToShow = 5;
    
    if (this.totalPages <= maxPagesToShow) {
      // Show all pages if total is less than or equal to max
      for (let i = 1; i <= this.totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Show current page with 2 pages before and after
      let startPage = Math.max(1, this.currentPage - 2);
      let endPage = Math.min(this.totalPages, this.currentPage + 2);
      
      // Adjust if at the beginning or end
      if (this.currentPage <= 3) {
        endPage = Math.min(maxPagesToShow, this.totalPages);
      } else if (this.currentPage >= this.totalPages - 2) {
        startPage = Math.max(1, this.totalPages - maxPagesToShow + 1);
      }
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  }
}