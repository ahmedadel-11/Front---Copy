import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { WorkerService, CompanyService, WorkerClassService } from '../../services';
import { LimitService } from '../../infrastructure/services/limit.service';
import { WorkerDto, WorkerLimitBreakdown, CompanyDto, WorkerClassDto, UpdateWorkerDto } from '../../shared';

@Component({
  selector: 'app-worker-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatDividerModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule
  ],
  template: `
    <div class="worker-detail-container">
      <!-- Header with Back Button -->
      <div class="header-section">
        <button mat-icon-button (click)="goBack()" class="back-button">
          <mat-icon>arrow_back</mat-icon>
        </button>
        <h1 class="page-title">Worker Details</h1>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="loading-container">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Loading worker details...</p>
      </div>

      <!-- Worker Details -->
      <div *ngIf="!loading && worker && !editMode" class="details-grid">
        <!-- Personal Information Card -->
        <mat-card class="info-card personal-card">
          <mat-card-header>
            <div class="card-icon personal-icon">
              <mat-icon>person</mat-icon>
            </div>
            <mat-card-title>Personal Information</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="info-row">
              <span class="info-label">
                <mat-icon>badge</mat-icon>
                Full Name
              </span>
              <span class="info-value">{{ worker.name }}</span>
            </div>
            <mat-divider></mat-divider>
            <div class="info-row">
              <span class="info-label">
                <mat-icon>email</mat-icon>
                Email Address
              </span>
              <span class="info-value">
                <a href="mailto:{{ worker.email }}" class="email-link">{{ worker.email }}</a>
              </span>
            </div>
            <mat-divider></mat-divider>
            <div class="info-row">
              <span class="info-label">
                <mat-icon>fingerprint</mat-icon>
                Worker ID
              </span>
              <span class="info-value">#{{ worker.id }}</span>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Company Information Card -->
        <mat-card class="info-card company-card">
          <mat-card-header>
            <div class="card-icon company-icon">
              <mat-icon>business</mat-icon>
            </div>
            <mat-card-title>Organization Details</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="info-row">
              <span class="info-label">
                <mat-icon>business_center</mat-icon>
                Company
              </span>
              <span class="info-value">
                <mat-chip class="company-chip">{{ worker.companyName }}</mat-chip>
              </span>
            </div>
            <mat-divider></mat-divider>
            <div class="info-row">
              <span class="info-label">
                <mat-icon>work</mat-icon>
                Worker Class
              </span>
              <span class="info-value">
                <mat-chip class="class-chip" *ngIf="worker.workerClassName">
                  {{ worker.workerClassName }}
                </mat-chip>
                <span *ngIf="!worker.workerClassName" class="no-value">Not Assigned</span>
              </span>
            </div>
            <mat-divider></mat-divider>
            <div class="info-row" *ngIf="breakdown">
              <span class="info-label">
                <mat-icon>attach_money</mat-icon>
                Company Limit
              </span>
              <span class="info-value limit-value">
                \${{ breakdown.companyLimit | number:'1.2-2' }}
              </span>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Billing Limits Breakdown Card -->
        <mat-card class="info-card limits-card full-width" *ngIf="breakdown">
          <mat-card-header>
            <div class="card-icon limits-icon">
              <mat-icon>analytics</mat-icon>
            </div>
            <mat-card-title>Billing Limits Breakdown</mat-card-title>
            <mat-card-subtitle>3-Tier Priority System Analysis</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <!-- Priority Explanation -->
            <div class="priority-explanation">
              <mat-icon class="explanation-icon">info</mat-icon>
              <p>{{ breakdown.priorityExplanation }}</p>
            </div>

            <mat-divider></mat-divider>

            <!-- Limit Tiers -->
            <div class="limits-breakdown">
              <!-- Class Limit -->
              <div class="limit-tier" 
                   [class.active]="breakdown.effectiveLimitScope === 'Class'"
                   [class.priority-1]="breakdown.effectiveLimitScope === 'Class'">
                <div class="tier-header">
                  <div class="tier-badge priority-1">
                    <mat-icon>looks_one</mat-icon>
                    <span>Priority 1</span>
                  </div>
                  <div class="tier-title">
                    <mat-icon>category</mat-icon>
                    <span>Worker Class Limit</span>
                  </div>
                </div>
                <div class="tier-content">
                  <div class="tier-value" *ngIf="breakdown.workerClassLimit !== null">
                    <span class="amount">\${{ breakdown.workerClassLimit | number:'1.2-2' }}</span>
                    <mat-chip *ngIf="breakdown.effectiveLimitScope === 'Class'" class="active-chip">
                      <mat-icon>check_circle</mat-icon>
                      ACTIVE
                    </mat-chip>
                  </div>
                  <div class="tier-value no-limit" *ngIf="breakdown.workerClassLimit === null">
                    <span class="no-limit-text">Not Set</span>
                  </div>
                  <div class="tier-description" *ngIf="breakdown.workerClassName">
                    Class: <strong>{{ breakdown.workerClassName }}</strong>
                  </div>
                </div>
              </div>

              <!-- Worker Individual Limit -->
              <div class="limit-tier" 
                   [class.active]="breakdown.effectiveLimitScope === 'Worker'"
                   [class.priority-2]="breakdown.effectiveLimitScope === 'Worker'">
                <div class="tier-header">
                  <div class="tier-badge priority-2">
                    <mat-icon>looks_two</mat-icon>
                    <span>Priority 2</span>
                  </div>
                  <div class="tier-title">
                    <mat-icon>person</mat-icon>
                    <span>Individual Worker Limit</span>
                  </div>
                </div>
                <div class="tier-content">
                  <div class="tier-value" *ngIf="breakdown.workerIndividualLimit !== null">
                    <span class="amount">\${{ breakdown.workerIndividualLimit | number:'1.2-2' }}</span>
                    <mat-chip *ngIf="breakdown.effectiveLimitScope === 'Worker'" class="active-chip">
                      <mat-icon>check_circle</mat-icon>
                      ACTIVE
                    </mat-chip>
                  </div>
                  <div class="tier-value no-limit" *ngIf="breakdown.workerIndividualLimit === null">
                    <span class="no-limit-text">Not Set</span>
                  </div>
                  <div class="tier-description">
                    Personal limit for this worker
                  </div>
                </div>
              </div>

              <!-- Company Limit -->
              <div class="limit-tier" 
                   [class.active]="breakdown.effectiveLimitScope === 'Company'"
                   [class.priority-3]="breakdown.effectiveLimitScope === 'Company'">
                <div class="tier-header">
                  <div class="tier-badge priority-3">
                    <mat-icon>looks_3</mat-icon>
                    <span>Priority 3</span>
                  </div>
                  <div class="tier-title">
                    <mat-icon>business</mat-icon>
                    <span>Company Fallback Limit</span>
                  </div>
                </div>
                <div class="tier-content">
                  <div class="tier-value">
                    <span class="amount">\${{ breakdown.companyLimit | number:'1.2-2' }}</span>
                    <mat-chip *ngIf="breakdown.effectiveLimitScope === 'Company'" class="active-chip">
                      <mat-icon>check_circle</mat-icon>
                      ACTIVE
                    </mat-chip>
                  </div>
                  <div class="tier-description">
                    Company: <strong>{{ breakdown.companyName }}</strong>
                  </div>
                </div>
              </div>
            </div>

            <mat-divider></mat-divider>

            <!-- Effective Limit Summary -->
            <div class="effective-limit-summary">
              <div class="summary-header">
                <mat-icon>payments</mat-icon>
                <h3>Effective Billing Limit</h3>
              </div>
              <div class="summary-content">
                <div class="effective-amount">
                  \${{ breakdown.effectiveLimit | number:'1.2-2' }}
                </div>
                <div class="effective-source">
                  <mat-chip [class]="'source-chip ' + breakdown.effectiveLimitScope.toLowerCase()">
                    <mat-icon>
                      {{ breakdown.effectiveLimitScope === 'Class' ? 'category' : 
                         breakdown.effectiveLimitScope === 'Worker' ? 'person' : 'business' }}
                    </mat-icon>
                    Source: {{ breakdown.effectiveLimitSource }}
                  </mat-chip>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Actions Card -->
        <mat-card class="info-card actions-card full-width">
          <mat-card-content>
            <div class="actions-grid">
              <button mat-raised-button color="primary" (click)="toggleEditMode()">
                <mat-icon>edit</mat-icon>
                Edit Worker
              </button>
              <button mat-raised-button (click)="goBack()">
                <mat-icon>arrow_back</mat-icon>
                Back to List
              </button>
              <button mat-raised-button color="warn" (click)="deleteWorker()">
                <mat-icon>delete</mat-icon>
                Delete Worker
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Edit Form -->
      <mat-card *ngIf="!loading && worker && editMode" class="edit-form-card">
        <mat-card-header>
          <div class="card-icon edit-icon">
            <mat-icon>edit</mat-icon>
          </div>
          <mat-card-title>Edit Worker</mat-card-title>
          <mat-card-subtitle>Update worker information</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="workerForm" class="edit-form">
            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Full Name</mat-label>
                <input matInput formControlName="name" placeholder="Enter worker name">
                <mat-icon matPrefix>person</mat-icon>
                <mat-error *ngIf="workerForm.get('name')?.hasError('required')">
                  Name is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Email Address</mat-label>
                <input matInput formControlName="email" type="email" placeholder="Enter email">
                <mat-icon matPrefix>email</mat-icon>
                <mat-error *ngIf="workerForm.get('email')?.hasError('required')">
                  Email is required
                </mat-error>
                <mat-error *ngIf="workerForm.get('email')?.hasError('email')">
                  Please enter a valid email
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Company</mat-label>
                <mat-select formControlName="companyId">
                  <mat-option *ngFor="let company of companies" [value]="company.id">
                    {{ company.name }}
                  </mat-option>
                </mat-select>
                <mat-icon matPrefix>business</mat-icon>
                <mat-error *ngIf="workerForm.get('companyId')?.hasError('required')">
                  Company is required
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Worker Class (Optional)</mat-label>
                <mat-select formControlName="workerClassId">
                  <mat-option [value]="null">None</mat-option>
                  <mat-option *ngFor="let workerClass of workerClasses" [value]="workerClass.id">
                    {{ workerClass.name }}
                  </mat-option>
                </mat-select>
                <mat-icon matPrefix>work</mat-icon>
              </mat-form-field>
            </div>

            <div class="form-row">
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Individual Billing Limit (Optional)</mat-label>
                <input matInput formControlName="billingLimit" type="number" min="0.01" step="0.01" placeholder="Enter limit">
                <mat-icon matPrefix>attach_money</mat-icon>
                <mat-error *ngIf="workerForm.get('billingLimit')?.hasError('min')">
                  Limit must be greater than 0
                </mat-error>
              </mat-form-field>
            </div>

            <div class="form-actions">
              <button mat-raised-button color="primary" (click)="saveWorker()" [disabled]="!workerForm.valid || saving">
                <mat-icon>save</mat-icon>
                {{ saving ? 'Saving...' : 'Save Changes' }}
              </button>
              <button mat-raised-button (click)="cancelEdit()" [disabled]="saving">
                <mat-icon>cancel</mat-icon>
                Cancel
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <!-- Error State -->
      <div *ngIf="!loading && !worker" class="error-container">
        <mat-icon class="error-icon">error_outline</mat-icon>
        <h2>Worker Not Found</h2>
        <p>The worker you're looking for doesn't exist or has been deleted.</p>
        <button mat-raised-button color="primary" (click)="goBack()">
          <mat-icon>arrow_back</mat-icon>
          Go Back
        </button>
      </div>
    </div>
  `,
  styles: [`
    .worker-detail-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 24px;
      background: var(--surface-background);
      min-height: 100vh;
    }

    .header-section {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 32px;
    }

    .back-button {
      background: white;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .page-title {
      margin: 0;
      font-size: 2rem;
      font-weight: 600;
      color: var(--primary-text);
    }

    /* Loading and Error States */
    .loading-container, .error-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px 20px;
      text-align: center;
    }

    .loading-container p {
      margin-top: 16px;
      color: #64748b;
      font-size: 1.1rem;
    }

    .error-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #ef4444;
      margin-bottom: 16px;
    }

    .error-container h2 {
      margin: 0 0 8px 0;
      color: var(--primary-text);
    }

    .error-container p {
      margin: 0 0 24px 0;
      color: #64748b;
    }

    /* Details Grid */
    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 24px;
    }

    .full-width {
      grid-column: 1 / -1;
    }

    /* Info Cards */
    .info-card {
      border-radius: 16px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      overflow: hidden;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .info-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
    }

    .info-card mat-card-header {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
      color: white;
      padding: 20px 24px;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .personal-card mat-card-header {
      background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%);
    }

    .company-card mat-card-header {
      background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
    }

    .limits-card mat-card-header {
      background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
    }

    .card-icon {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255, 255, 255, 0.2);
    }

    .card-icon mat-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
      color: white;
    }

    mat-card-title {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
      color: white !important;
    }

    mat-card-subtitle {
      margin: 4px 0 0 0;
      opacity: 0.9;
      color: white !important;
    }

    mat-card-content {
      padding: 24px;
    }

    /* Info Rows */
    .info-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 16px 0;
      gap: 16px;
    }

    .info-label {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #64748b;
      font-weight: 500;
      font-size: 0.95rem;
    }

    .info-label mat-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: #94a3b8;
    }

    .info-value {
      font-weight: 600;
      color: var(--primary-text);
      font-size: 1rem;
      text-align: right;
    }

    .email-link {
      color: #3b82f6;
      text-decoration: none;
      transition: color 0.2s;
    }

    .email-link:hover {
      color: #1d4ed8;
      text-decoration: underline;
    }

    .no-value {
      color: #94a3b8;
      font-style: italic;
    }

    .limit-value {
      color: #10b981;
      font-size: 1.1rem;
    }

    /* Chips */
    .company-chip {
      background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
      color: #1e40af;
      font-weight: 600;
    }

    .class-chip {
      background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
      color: #92400e;
      font-weight: 600;
    }

    /* Priority Explanation */
    .priority-explanation {
      display: flex;
      gap: 12px;
      padding: 16px;
      background: #f8fafc;
      border-radius: 8px;
      margin-bottom: 24px;
    }

    .explanation-icon {
      color: #3b82f6;
      flex-shrink: 0;
    }

    .priority-explanation p {
      margin: 0;
      color: #475569;
      line-height: 1.6;
    }

    /* Limits Breakdown */
    .limits-breakdown {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin: 24px 0;
    }

    .limit-tier {
      border: 2px solid #e2e8f0;
      border-radius: 12px;
      padding: 20px;
      transition: all 0.3s;
      background: white;
    }

    .limit-tier.active {
      border-color: #3b82f6;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(96, 165, 250, 0.05) 100%);
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
    }

    .limit-tier.priority-1.active {
      border-color: #fbbf24;
      background: linear-gradient(135deg, rgba(251, 191, 36, 0.05) 0%, rgba(252, 211, 77, 0.05) 100%);
    }

    .limit-tier.priority-2.active {
      border-color: #3b82f6;
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(96, 165, 250, 0.05) 100%);
    }

    .limit-tier.priority-3.active {
      border-color: #a78bfa;
      background: linear-gradient(135deg, rgba(167, 139, 250, 0.05) 0%, rgba(196, 181, 253, 0.05) 100%);
    }

    .tier-header {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 16px;
    }

    .tier-badge {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
    }

    .tier-badge.priority-1 {
      background: linear-gradient(135deg, #fbbf24 0%, #fcd34d 100%);
      color: white;
    }

    .tier-badge.priority-2 {
      background: linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%);
      color: white;
    }

    .tier-badge.priority-3 {
      background: linear-gradient(135deg, #a78bfa 0%, #c4b5fd 100%);
      color: white;
    }

    .tier-badge mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .tier-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      color: var(--primary-text);
    }

    .tier-title mat-icon {
      color: #64748b;
    }

    .tier-content {
      margin-left: 0;
    }

    .tier-value {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 8px;
    }

    .tier-value .amount {
      font-size: 2rem;
      font-weight: 800;
      color: #10b981;
    }

    .tier-value.no-limit .no-limit-text {
      font-size: 1.5rem;
      font-weight: 600;
      color: #94a3b8;
    }

    .active-chip {
      background: linear-gradient(135deg, #10b981 0%, #34d399 100%);
      color: white;
      font-weight: 700;
    }

    .active-chip mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .tier-description {
      color: #64748b;
      font-size: 0.875rem;
    }

    /* Effective Limit Summary */
    .effective-limit-summary {
      padding: 24px;
      background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
      border-radius: 12px;
      margin-top: 24px;
    }

    .summary-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 16px;
    }

    .summary-header mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #3b82f6;
    }

    .summary-header h3 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-text);
    }

    .summary-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .effective-amount {
      font-size: 3rem;
      font-weight: 800;
      color: #10b981;
    }

    .source-chip {
      font-weight: 600;
      padding: 8px 16px;
    }

    .source-chip.class {
      background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
      color: #92400e;
    }

    .source-chip.worker {
      background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
      color: #1e40af;
    }

    .source-chip.company {
      background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%);
      color: #be185d;
    }

    .source-chip mat-icon {
      font-size: 18px;
      width: 18px;
      height: 18px;
    }

    /* Actions Card */
    .actions-card mat-card-content {
      padding: 20px;
    }

    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }

    .actions-grid button {
      padding: 12px 24px;
      font-weight: 600;
    }

    /* Edit Form Card */
    .edit-form-card {
      margin-top: 24px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }

    .edit-icon {
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    }

    .edit-form {
      display: flex;
      flex-direction: column;
      gap: 20px;
      margin-top: 20px;
    }

    .form-row {
      width: 100%;
    }

    .full-width {
      width: 100%;
    }

    .form-actions {
      display: flex;
      gap: 16px;
      justify-content: flex-end;
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
    }

    .form-actions button {
      min-width: 120px;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .worker-detail-container {
        padding: 16px;
      }

      .details-grid {
        grid-template-columns: 1fr;
      }

      .page-title {
        font-size: 1.5rem;
      }

      .info-row {
        flex-direction: column;
        align-items: flex-start;
      }

      .info-value {
        text-align: left;
      }

      .summary-content {
        flex-direction: column;
        align-items: flex-start;
      }

      .effective-amount {
        font-size: 2.5rem;
      }

      .actions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class WorkerDetailComponent implements OnInit {
  worker: WorkerDto | null = null;
  breakdown: WorkerLimitBreakdown | null = null;
  loading = true;
  workerId: number = 0;
  editMode = false;
  saving = false;
  workerForm: FormGroup;
  companies: CompanyDto[] = [];
  workerClasses: WorkerClassDto[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private workerService: WorkerService,
    private companyService: CompanyService,
    private workerClassService: WorkerClassService,
    private limitService: LimitService,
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
    this.route.params.subscribe(params => {
      this.workerId = +params['id'];
      this.loadWorkerDetails();
      this.loadCompanies();
      this.loadWorkerClasses();
    });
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

  loadWorkerDetails() {
    this.loading = true;
    
    // Load worker basic info
    this.workerService.getWorker(this.workerId).subscribe({
      next: (worker) => {
        this.worker = worker;
        
        // Load limit breakdown
        this.limitService.getWorkerBreakdownById(this.workerId).subscribe({
          next: (breakdown) => {
            this.breakdown = breakdown;
            this.loading = false;
          },
          error: (error) => {
            console.error('Error loading limit breakdown:', error);
            this.loading = false;
          }
        });
      },
      error: (error) => {
        console.error('Error loading worker:', error);
        this.loading = false;
      }
    });
  }

  goBack() {
    this.router.navigate(['/workers']);
  }

  toggleEditMode() {
    this.editMode = true;
    if (this.worker) {
      this.workerForm.patchValue({
        name: this.worker.name,
        email: this.worker.email,
        billingLimit: this.worker.billingLimit,
        companyId: this.worker.companyId,
        workerClassId: this.worker.workerClassId
      });
    }
  }

  cancelEdit() {
    this.editMode = false;
    this.workerForm.reset();
  }

  saveWorker() {
    if (this.workerForm.valid && this.worker) {
      this.saving = true;
      const formValue = this.workerForm.value;
      const workerData: UpdateWorkerDto = {
        name: formValue.name,
        email: formValue.email,
        billingLimit: formValue.billingLimit || null,
        companyId: formValue.companyId,
        workerClassId: formValue.workerClassId || null
      };
      
      this.workerService.updateWorker(this.workerId, workerData).subscribe({
        next: () => {
          this.snackBar.open('Worker updated successfully', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.saving = false;
          this.editMode = false;
          this.loadWorkerDetails(); // Reload to show updated data
        },
        error: (error) => {
          this.snackBar.open('Error updating worker', 'Close', {
            duration: 3000,
            panelClass: ['error-snackbar']
          });
          console.error('Error updating worker:', error);
          this.saving = false;
        }
      });
    }
  }

  deleteWorker() {
    if (confirm(`Are you sure you want to delete ${this.worker?.name}?`)) {
      this.workerService.deleteWorker(this.workerId).subscribe({
        next: () => {
          this.router.navigate(['/workers']);
        },
        error: (error) => {
          console.error('Error deleting worker:', error);
          alert('Failed to delete worker');
        }
      });
    }
  }
}
