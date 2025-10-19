import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatIconModule
  ],
  template: `
    <div class="login-container">
      <div class="login-background">
        <div class="background-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
        </div>
      </div>
      
      <div class="login-content">
        <div class="brand-section">
          <div class="brand-logo">
            <mat-icon class="logo-icon">account_balance</mat-icon>
          </div>
          <h1 class="brand-title">Billing System</h1>
          <p class="brand-subtitle">Streamline your billing operations with ease</p>
        </div>

        <mat-card class="login-card scale-in">
          <mat-card-header class="card-header">
            <mat-card-title class="login-title">Welcome Back</mat-card-title>
            <mat-card-subtitle class="login-subtitle">Sign in to your account</mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content class="card-content">
            <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="login-form">
              <div class="form-field">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Username</mat-label>
                  <input matInput formControlName="username" required>
                  <mat-icon matSuffix>person</mat-icon>
                  <mat-error *ngIf="loginForm.get('username')?.hasError('required')">
                    Username is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="form-field">
                <mat-form-field appearance="outline" class="modern-field">
                  <mat-label>Password</mat-label>
                  <input matInput [type]="hidePassword ? 'password' : 'text'" formControlName="password" required>
                  <button mat-icon-button matSuffix (click)="hidePassword = !hidePassword" type="button">
                    <mat-icon>{{hidePassword ? 'visibility_off' : 'visibility'}}</mat-icon>
                  </button>
                  <mat-error *ngIf="loginForm.get('password')?.hasError('required')">
                    Password is required
                  </mat-error>
                </mat-form-field>
              </div>

              <div class="login-actions">
                <button 
                  mat-raised-button 
                  color="primary" 
                  type="submit" 
                  [disabled]="loginForm.invalid || isLoading"
                  class="login-button">
                  <div *ngIf="isLoading" class="loading-content">
                    <mat-spinner diameter="20"></mat-spinner>
                    <span>Signing in...</span>
                  </div>
                  <div *ngIf="!isLoading" class="button-content">
                    <span>Sign In</span>
                    <mat-icon>arrow_forward</mat-icon>
                  </div>
                </button>
              </div>
            </form>

            <div class="divider">
              <span>or use demo credentials</span>
            </div>

            <div class="demo-credentials">
              <div class="demo-card">
                <mat-icon class="demo-icon">info</mat-icon>
                <div class="demo-info">
                  <p class="demo-title">Demo Account</p>
                  <p class="demo-details">Username: <strong>admin</strong> | Password: <strong>admin</strong></p>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    /* Animated Background */
    .login-background {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
      z-index: -1;
    }

    .background-shapes {
      position: absolute;
      width: 100%;
      height: 100%;
      overflow: hidden;
    }

    .shape {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.1);
      animation: float 6s ease-in-out infinite;
    }

    .shape-1 {
      width: 200px;
      height: 200px;
      top: 10%;
      left: 10%;
      animation-delay: 0s;
    }

    .shape-2 {
      width: 150px;
      height: 150px;
      top: 60%;
      right: 20%;
      animation-delay: 2s;
    }

    .shape-3 {
      width: 100px;
      height: 100px;
      bottom: 20%;
      left: 30%;
      animation-delay: 4s;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }

    /* Login Content */
    .login-content {
      display: flex;
      align-items: center;
      gap: 60px;
      max-width: 1200px;
      width: 100%;
      padding: 40px;
      z-index: 1;
    }

    /* Brand Section */
    .brand-section {
      flex: 1;
      text-align: center;
      color: white;
    }

    .brand-logo {
      margin-bottom: 24px;
    }

    .logo-icon {
      font-size: 80px;
      width: 80px;
      height: 80px;
      color: white;
      filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.2));
    }

    .brand-title {
      font-size: 3rem;
      font-weight: 700;
      margin: 0 0 16px 0;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
      letter-spacing: -1px;
    }

    .brand-subtitle {
      font-size: 1.25rem;
      opacity: 0.9;
      margin: 0;
      font-weight: 300;
    }

    /* Login Card */
    .login-card {
      flex: 0 0 400px;
      max-width: 400px;
      padding: 0;
      border-radius: 20px !important;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
      backdrop-filter: blur(10px);
      background: rgba(255, 255, 255, 0.95) !important;
    }

    .card-header {
      padding: 32px 32px 16px;
      text-align: center;
    }

    .login-title {
      font-size: 1.75rem !important;
      font-weight: 600 !important;
      color: var(--primary-dark) !important;
      margin: 0 !important;
    }

    .login-subtitle {
      color: #64748b !important;
      font-size: 0.95rem !important;
      margin-top: 8px !important;
    }

    .card-content {
      padding: 16px 32px 32px;
    }

    /* Form Styling */
    .login-form {
      margin-bottom: 24px;
    }

    .form-field {
      margin-bottom: 20px;
    }

    .modern-field {
      width: 100%;
    }

    .modern-field .mat-mdc-form-field-wrapper {
      border-radius: 12px;
    }

    /* Login Button */
    .login-button {
      width: 100%;
      height: 48px;
      border-radius: 12px !important;
      font-size: 1rem !important;
      font-weight: 600 !important;
      text-transform: none !important;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4) !important;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%) !important;
    }

    .login-button:hover {
      box-shadow: 0 6px 16px rgba(59, 130, 246, 0.5) !important;
      transform: translateY(-1px);
    }

    .login-button:disabled {
      opacity: 0.7;
      transform: none;
    }

    .loading-content, .button-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }

    /* Divider */
    .divider {
      position: relative;
      text-align: center;
      margin: 24px 0;
      color: #64748b;
      font-size: 0.875rem;
    }

    .divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: #e2e8f0;
      z-index: -1;
    }

    .divider span {
      background: white;
      padding: 0 16px;
    }

    /* Demo Credentials */
    .demo-credentials {
      margin-top: 16px;
    }

    .demo-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px;
      background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
      border: 1px solid #0ea5e9;
      border-radius: 12px;
      transition: var(--transition);
    }

    .demo-card:hover {
      background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%);
      transform: scale(1.02);
    }

    .demo-icon {
      color: #0ea5e9;
      font-size: 20px;
    }

    .demo-info {
      flex: 1;
    }

    .demo-title {
      margin: 0 0 4px 0;
      font-weight: 600;
      color: #0c4a6e;
      font-size: 0.875rem;
    }

    .demo-details {
      margin: 0;
      font-size: 0.8rem;
      color: #075985;
    }

    /* Responsive Design */
    @media (max-width: 1024px) {
      .login-content {
        flex-direction: column;
        gap: 40px;
        padding: 24px;
      }

      .brand-section {
        flex: none;
      }

      .brand-title {
        font-size: 2.5rem;
      }

      .login-card {
        flex: none;
        width: 100%;
        max-width: 400px;
      }
    }

    @media (max-width: 768px) {
      .login-content {
        padding: 20px;
      }

      .brand-title {
        font-size: 2rem;
      }

      .brand-subtitle {
        font-size: 1.1rem;
      }

      .logo-icon {
        font-size: 60px;
        width: 60px;
        height: 60px;
      }

      .login-card {
        max-width: 100%;
      }

      .card-header {
        padding: 24px 24px 12px;
      }

      .card-content {
        padding: 12px 24px 24px;
      }
    }

    @media (max-width: 480px) {
      .shape {
        display: none;
      }

      .brand-section {
        margin-bottom: 20px;
      }

      .login-content {
        gap: 20px;
      }
    }
  `]
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  isLoading = false;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.loginForm = this.fb.group({
      username: ['admin', Validators.required],
      password: ['admin', Validators.required]
    });
  }

  ngOnInit() {
    // Redirect if already logged in
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const credentials = this.loginForm.value;

      this.authService.login(credentials).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.snackBar.open('Login successful!', 'Close', {
            duration: 3000,
            panelClass: ['success-snackbar']
          });
          this.router.navigate(['/dashboard']);
        },
        error: (error) => {
          this.isLoading = false;
          console.error('Login error details:', error);
          console.error('Error status:', error.status);
          console.error('Error message:', error.error);
          
          let errorMessage = 'Login failed. Please check your credentials.';
          
          if (error.status === 0) {
            errorMessage = 'Cannot connect to server. Please check if the API is running on https://localhost:7230';
          } else if (error.status === 401) {
            errorMessage = 'Invalid username or password.';
          } else if (error.status === 404) {
            errorMessage = 'Login endpoint not found. Please check the API configuration.';
          } else if (error.error?.message) {
            errorMessage = error.error.message;
          }
          
          this.snackBar.open(errorMessage, 'Close', {
            duration: 5000,
            panelClass: ['error-snackbar']
          });
        }
      });
    }
  }
}