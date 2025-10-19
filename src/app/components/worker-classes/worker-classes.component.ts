import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTabsModule } from '@angular/material/tabs';
import { MatChipsModule } from '@angular/material/chips';
import { MatExpansionModule } from '@angular/material/expansion';
import { Subscription } from 'rxjs';
import { WorkerClassService, SearchService } from '../../services';
import { WorkerClassDto, CreateWorkerClassDto, UpdateWorkerClassDto, WorkerDto, EffectiveLimitDetails } from '../../shared';
import { SearchCriteria, SearchResult } from '../../services/search.service';
import { AdvancedSearchComponent, SearchFieldConfig } from '../shared/advanced-search.component';

@Component({
  selector: 'app-worker-classes',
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
    MatSnackBarModule,
    MatTooltipModule,
    MatTabsModule,
    MatChipsModule,
    MatExpansionModule,
    AdvancedSearchComponent
  ],
  template: `
    <div class="worker-classes-container">
      <div class="header">
        <h1>Worker Classes</h1>
        <button mat-raised-button color="primary" (click)="openDialog()">
          <mat-icon>add</mat-icon>
          Add Worker Class
        </button>
      </div>

      <!-- Advanced Search Component -->
      <app-advanced-search
        [searchFields]="searchFields"
        [suggestions]="searchSuggestions"
        placeholder="Search worker classes by name, billing limit..."
        (searchChange)="onSearchChange($event)"
        (suggestionRequested)="onSuggestionRequested($event)">
      </app-advanced-search>

      <!-- Search Results Summary -->
      <div class="search-results" *ngIf="searchResult">
        <span class="results-text">
          {{ searchResult.data.length }} of {{ searchResult.totalCount }} worker classes
          <span *ngIf="searchResult.data.length !== workerClasses.length">(filtered from {{ workerClasses.length }} total)</span>
        </span>
      </div>

      <mat-card class="data-table-card scale-in">
        <mat-card-header class="table-header">
          <mat-card-title class="table-title">
            <mat-icon class="title-icon">engineering</mat-icon>
            Worker Classes
          </mat-card-title>
          <mat-card-subtitle class="table-subtitle">
            Define worker classifications and hourly rates
          </mat-card-subtitle>
        </mat-card-header>
        
        <div class="table-container">
          <mat-table [dataSource]="filteredWorkerClasses" class="enhanced-table worker-classes-table">
            <ng-container matColumnDef="name">
              <mat-header-cell *matHeaderCellDef class="header-cell">
                <div class="header-content">
                  <mat-icon class="column-icon">work</mat-icon>
                  <span class="column-title">Class Name</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let workerClass" class="data-cell">
                <div class="cell-content primary-text">
                  {{ workerClass.name }}
                </div>
              </mat-cell>
            </ng-container>

            <ng-container matColumnDef="billingLimit">
              <mat-header-cell *matHeaderCellDef class="header-cell limit-header">
                <div class="header-content">
                  <mat-icon class="column-icon">attach_money</mat-icon>
                  <span class="column-title">Billing Limit</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let workerClass" class="data-cell limit-cell">
                <div class="limit-badge" *ngIf="workerClass.billingLimit; else noLimit">
                  <mat-icon class="limit-icon">payments</mat-icon>
                  <span class="limit-amount">\${{ workerClass.billingLimit | number:'1.2-2' }}</span>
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
              <mat-header-cell *matHeaderCellDef class="header-cell count-header">
                <div class="header-content">
                  <mat-icon class="column-icon">people</mat-icon>
                  <span class="column-title">Workers</span>
                </div>
              </mat-header-cell>
              <mat-cell *matCellDef="let workerClass" class="data-cell count-cell">
                <div class="count-badge">
                  <mat-icon class="count-icon">person</mat-icon>
                  <span class="count-number">{{ workerClass.workerCount }}</span>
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
              <mat-cell *matCellDef="let workerClass" class="data-cell actions-cell">
                <div class="action-buttons">
                  <button mat-icon-button class="action-btn view-btn" 
                          (click)="viewWorkersInClass(workerClass.id)"
                          matTooltip="View Workers in Class">
                    <mat-icon>group</mat-icon>
                  </button>
                  <button mat-icon-button class="action-btn analytics-btn" 
                          (click)="viewEffectiveLimits(workerClass.id)"
                          matTooltip="View Effective Limits">
                    <mat-icon>analytics</mat-icon>
                  </button>
                  <button mat-icon-button class="action-btn edit-btn" 
                          (click)="editWorkerClass(workerClass)"
                          matTooltip="Edit Worker Class">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button class="action-btn delete-btn" 
                          color="warn" 
                          (click)="deleteWorkerClass(workerClass.id)"
                          matTooltip="Delete Worker Class">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </mat-cell>
            </ng-container>

            <mat-header-row *matHeaderRowDef="displayedColumns" class="table-header-row"></mat-header-row>
            <mat-row *matRowDef="let row; columns: displayedColumns;" class="table-data-row"></mat-row>
          </mat-table>
        </div>
      </mat-card>

      <!-- Add/Edit Form -->
      <mat-card *ngIf="showForm" class="form-card">
        <mat-card-header>
          <mat-card-title>{{ editingWorkerClass ? 'Edit Worker Class' : 'Add New Worker Class' }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="workerClassForm" (ngSubmit)="saveWorkerClass()">
            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Class Name</mat-label>
                <input matInput formControlName="name" required>
                <mat-error *ngIf="workerClassForm.get('name')?.hasError('required')">
                  Class name is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Billing Limit</mat-label>
                <input matInput type="number" step="0.01" formControlName="billingLimit">
                <mat-hint>Leave empty for no limit</mat-hint>
                <mat-error *ngIf="workerClassForm.get('billingLimit')?.hasError('min')">
                  Billing limit must be greater than 0
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-actions">
              <button type="button" mat-button (click)="cancelForm()">Cancel</button>
              <button type="submit" mat-raised-button color="primary" [disabled]="workerClassForm.invalid">
                {{ editingWorkerClass ? 'Update' : 'Save' }}
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <!-- Workers in Class View -->
      <mat-card *ngIf="selectedClassId" class="workers-view-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon>group</mat-icon>
            Workers in Class: {{getSelectedClassName()}}
          </mat-card-title>
          <button mat-icon-button (click)="closeWorkersView()" class="close-btn">
            <mat-icon>close</mat-icon>
          </button>
        </mat-card-header>
        
        <mat-card-content>
          <mat-tab-group>
            <!-- Simple Workers List -->
            <mat-tab label="Workers in Class">
              <div class="tab-content">
                <div *ngIf="loadingWorkers" class="loading">
                  <mat-icon class="spinning">refresh</mat-icon>
                  Loading workers...
                </div>
                
                <div *ngIf="!loadingWorkers && workersInClass.length === 0" class="no-data">
                  <mat-icon>group_off</mat-icon>
                  <p>No workers assigned to this class</p>
                </div>
                
                <mat-table *ngIf="!loadingWorkers && workersInClass.length > 0" [dataSource]="workersInClass" class="workers-table">
                  <ng-container matColumnDef="name">
                    <th mat-header-cell *matHeaderCellDef>Worker Name</th>
                    <td mat-cell *matCellDef="let worker">{{worker.name}}</td>
                  </ng-container>

                  <ng-container matColumnDef="email">
                    <th mat-header-cell *matHeaderCellDef>Email</th>
                    <td mat-cell *matCellDef="let worker">{{worker.email}}</td>
                  </ng-container>

                  <ng-container matColumnDef="billingLimit">
                    <th mat-header-cell *matHeaderCellDef>Individual Limit</th>
                    <td mat-cell *matCellDef="let worker">
                      <span *ngIf="worker.billingLimit">{{worker.billingLimit | currency}}</span>
                      <span *ngIf="!worker.billingLimit" class="no-limit">No individual limit</span>
                    </td>
                  </ng-container>

                  <ng-container matColumnDef="companyName">
                    <th mat-header-cell *matHeaderCellDef>Company</th>
                    <td mat-cell *matCellDef="let worker">{{worker.companyName}}</td>
                  </ng-container>

                  <tr mat-header-row *matHeaderRowDef="['name', 'email', 'billingLimit', 'companyName']"></tr>
                  <tr mat-row *matRowDef="let row; columns: ['name', 'email', 'billingLimit', 'companyName'];"></tr>
                </mat-table>
              </div>
            </mat-tab>

            <!-- Effective Limits Analysis -->
            <mat-tab label="Effective Limits Analysis">
              <div class="tab-content">
                <button mat-raised-button color="primary" 
                        (click)="viewEffectiveLimits(selectedClassId)" 
                        [disabled]="loadingWorkers"
                        class="refresh-btn">
                  <mat-icon>refresh</mat-icon>
                  Load Effective Limits
                </button>
                
                <div *ngIf="loadingWorkers" class="loading">
                  <mat-icon class="spinning">refresh</mat-icon>
                  Analyzing effective limits...
                </div>
                
                <div *ngIf="!loadingWorkers && effectiveLimitsData.length === 0" class="no-data">
                  <mat-icon>analytics_off</mat-icon>
                  <p>Click "Load Effective Limits" to see priority system analysis</p>
                </div>
                
                <div *ngIf="!loadingWorkers && effectiveLimitsData.length > 0" class="effective-limits-container">
                  <mat-expansion-panel *ngFor="let worker of effectiveLimitsData" class="worker-panel">
                    <mat-expansion-panel-header>
                      <mat-panel-title>
                        {{worker.workerName}} ({{worker.workerEmail}})
                      </mat-panel-title>
                      <mat-panel-description>
                        Effective: {{worker.effectiveLimit | currency}} 
                        <mat-chip [color]="getScopeChipColor(worker.effectiveLimitScope)" selected class="scope-chip">
                          {{worker.effectiveLimitScope}}
                        </mat-chip>
                      </mat-panel-description>
                    </mat-expansion-panel-header>
                    
                    <div class="limit-details">
                      <div class="limit-tier">
                        <h4>🥇 Class Limit (Priority 1)</h4>
                        <span *ngIf="worker.workerClassLimit">{{worker.workerClassLimit | currency}}</span>
                        <span *ngIf="!worker.workerClassLimit" class="no-limit">Not set</span>
                      </div>
                      
                      <div class="limit-tier">
                        <h4>🥈 Individual Worker Limit (Priority 2)</h4>
                        <span *ngIf="worker.workerIndividualLimit">{{worker.workerIndividualLimit | currency}}</span>
                        <span *ngIf="!worker.workerIndividualLimit" class="no-limit">Not set</span>
                      </div>
                      
                      <div class="limit-tier">
                        <h4>🥉 Company Limit (Priority 3 - Fallback)</h4>
                        <span>{{worker.companyLimit | currency}}</span>
                      </div>
                      
                      <div class="effective-result">
                        <strong>Effective Limit: {{worker.effectiveLimit | currency}}</strong>
                        <br>
                        <em>Source: {{worker.effectiveLimitSource}} ({{worker.effectiveLimitScope}} level)</em>
                      </div>
                    </div>
                  </mat-expansion-panel>
                </div>
              </div>
            </mat-tab>
          </mat-tab-group>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .worker-classes-container {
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
      background: linear-gradient(135deg, var(--accent-amber) 0%, var(--accent-amber-dark) 100%);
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
    }

    .description-text {
      max-width: 300px;
      word-wrap: break-word;
      line-height: 1.4;
    }

    /* Limit Badge Styling */
    .limit-header {
      text-align: center;
    }

    .limit-cell {
      text-align: center;
    }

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
    .count-header {
      text-align: center;
    }

    .count-cell {
      text-align: center;
    }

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
      margin-bottom: 16px;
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
      .worker-classes-container {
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

      .description-text {
        max-width: 200px;
      }

      .limit-badge, .no-limit-badge, .count-badge {
        font-size: 0.875rem;
        padding: 6px 12px;
      }
    }

    /* Workers View Styles */
    .workers-view-card {
      margin-top: 20px;
      position: relative;
    }

    .close-btn {
      position: absolute;
      top: 8px;
      right: 8px;
    }

    .tab-content {
      padding: 20px 0;
    }

    .loading {
      display: flex;
      align-items: center;
      gap: 10px;
      justify-content: center;
      padding: 40px;
      color: var(--primary-color);
    }

    .spinning {
      animation: spin 1s linear infinite;
    }

    .no-data {
      text-align: center;
      padding: 40px;
      color: var(--text-secondary);
    }

    .no-data mat-icon {
      font-size: 3rem;
      width: 3rem;
      height: 3rem;
      margin-bottom: 10px;
    }

    .workers-table {
      width: 100%;
    }

    .no-limit {
      color: var(--text-secondary);
      font-style: italic;
    }

    .refresh-btn {
      margin-bottom: 20px;
    }

    .effective-limits-container {
      margin-top: 20px;
    }

    .worker-panel {
      margin-bottom: 10px;
    }

    .scope-chip {
      margin-left: 10px;
    }

    .limit-details {
      padding: 20px 0;
    }

    .limit-tier {
      background: #f8f9fa;
      border-radius: 8px;
      padding: 15px;
      margin-bottom: 10px;
      border-left: 4px solid var(--primary-color);
    }

    .limit-tier h4 {
      margin: 0 0 8px 0;
      color: var(--text-primary);
      font-size: 1rem;
    }

    .limit-tier span {
      font-size: 1.1rem;
      font-weight: 500;
      color: var(--primary-color);
    }

    .effective-result {
      background: var(--gradient-primary);
      color: white;
      padding: 15px;
      border-radius: 8px;
      margin-top: 15px;
      text-align: center;
    }

    .view-btn {
      color: var(--primary-color);
    }

    .analytics-btn {
      color: #ff9800;
    }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
  `]
})
export class WorkerClassesComponent implements OnInit, OnDestroy {
  workerClasses: WorkerClassDto[] = [];
  filteredWorkerClasses: WorkerClassDto[] = [];
  displayedColumns: string[] = ['name', 'billingLimit', 'workerCount', 'actions'];
  showForm = false;
  editingWorkerClass: WorkerClassDto | null = null;
  workerClassForm: FormGroup;

  // Enhanced functionality
  selectedClassId: number | null = null;
  workersInClass: WorkerDto[] = [];
  effectiveLimitsData: EffectiveLimitDetails[] = [];
  loadingWorkers = false;
  workersDisplayedColumns: string[] = ['name', 'email', 'individualLimit', 'effectiveLimit', 'effectiveScope'];

  // Search-related properties
  searchFields: SearchFieldConfig[] = [
    { key: 'name', label: 'Class Name', type: 'string' },
    { key: 'billingLimit', label: 'Billing Limit', type: 'number' },
    { key: 'workerCount', label: 'Worker Count', type: 'number' }
  ];
  searchSuggestions: string[] = [];
  searchResult: SearchResult<WorkerClassDto> | null = null;
  private searchSubscription = new Subscription();

  constructor(
    private workerClassService: WorkerClassService,
    private searchService: SearchService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.workerClassForm = this.fb.group({
      name: ['', Validators.required],
      billingLimit: ['', [Validators.min(0.01)]]
    });
  }

  ngOnInit() {
    this.loadWorkerClasses();
  }

  loadWorkerClasses() {
    this.workerClassService.getWorkerClasses().subscribe({
      next: (classes) => {
        this.workerClasses = classes;
        this.filteredWorkerClasses = classes; // Initialize filtered worker classes
        console.log('Loaded worker classes:', classes);
      },
      error: (error) => {
        this.snackBar.open('Error loading worker classes', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        console.error('Error loading worker classes:', error);
      }
    });
  }

  openDialog() {
    this.showForm = true;
    this.editingWorkerClass = null;
    this.workerClassForm.reset();
  }

  editWorkerClass(workerClass: WorkerClassDto) {
    this.showForm = true;
    this.editingWorkerClass = workerClass;
    this.workerClassForm.patchValue({
      name: workerClass.name,
      billingLimit: workerClass.billingLimit
    });
  }

  cancelForm() {
    this.showForm = false;
    this.editingWorkerClass = null;
    this.workerClassForm.reset();
  }

  saveWorkerClass() {
    if (this.workerClassForm.valid) {
      const formValue = this.workerClassForm.value;
      const workerClassData: CreateWorkerClassDto | UpdateWorkerClassDto = {
        name: formValue.name,
        billingLimit: formValue.billingLimit || null
      };
      
      if (this.editingWorkerClass) {
        this.workerClassService.updateWorkerClass(this.editingWorkerClass.id, workerClassData as UpdateWorkerClassDto).subscribe({
          next: () => {
            this.snackBar.open('Worker class updated successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkerClasses();
            this.cancelForm();
          },
          error: (error) => {
            this.snackBar.open('Error updating worker class', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error updating worker class:', error);
          }
        });
      } else {
        this.workerClassService.createWorkerClass(workerClassData as CreateWorkerClassDto).subscribe({
          next: () => {
            this.snackBar.open('Worker class created successfully', 'Close', {
              duration: 3000,
              panelClass: ['success-snackbar']
            });
            this.loadWorkerClasses();
            this.cancelForm();
          },
          error: (error) => {
            this.snackBar.open('Error creating worker class', 'Close', {
              duration: 3000,
              panelClass: ['error-snackbar']
            });
            console.error('Error creating worker class:', error);
          }
        });
      }
    }
  }

  deleteWorkerClass(id: number) {
    if (confirm('Are you sure you want to delete this worker class?')) {
      this.workerClassService.deleteWorkerClass(id).subscribe({
        next: () => {
          this.snackBar.open('Worker class deleted successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.loadWorkerClasses();
        },
        error: (error) => {
          this.snackBar.open('Error deleting worker class', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error deleting worker class:', error);
        }
      });
    }
  }

  // Enhanced functionality methods
  viewWorkersInClass(classId: number) {
    this.selectedClassId = classId;
    this.loadingWorkers = true;
    
    this.workerClassService.getWorkersInClass(classId).subscribe({
      next: (workers) => {
        this.workersInClass = workers;
        this.loadingWorkers = false;
      },
      error: (error) => {
        this.snackBar.open('Error loading workers in class', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        this.loadingWorkers = false;
        console.error('Error loading workers in class:', error);
      }
    });
  }

  viewEffectiveLimits(classId: number) {
    this.selectedClassId = classId;
    this.loadingWorkers = true;
    
    this.workerClassService.getWorkersWithEffectiveLimits(classId).subscribe({
      next: (data) => {
        this.effectiveLimitsData = data;
        this.loadingWorkers = false;
      },
      error: (error) => {
        this.snackBar.open('Error loading effective limits', 'Close', {
          duration: 3000,
          panelClass: ['error-snackbar']
        });
        this.loadingWorkers = false;
        console.error('Error loading effective limits:', error);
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

  closeWorkersView() {
    this.selectedClassId = null;
    this.workersInClass = [];
    this.effectiveLimitsData = [];
  }

  getSelectedClassName(): string {
    if (!this.selectedClassId) return '';
    const selectedClass = this.workerClasses.find(wc => wc.id === this.selectedClassId);
    return selectedClass ? selectedClass.name : '';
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
    const searchFieldKeys = this.searchFields.map(field => field.key);
    this.searchResult = this.searchService.performClientSearch(this.workerClasses, searchFieldKeys, criteria);
    this.filteredWorkerClasses = this.searchResult.data;
  }

  private updateSearchSuggestions(searchTerm: string) {
    if (searchTerm.length >= 2) {
      const searchFieldKeys = this.searchFields.map(field => field.key);
      this.searchSuggestions = this.searchService.getSearchSuggestions(
        this.workerClasses,
        searchFieldKeys,
        searchTerm
      );
    } else {
      this.searchSuggestions = [];
    }
  }
}