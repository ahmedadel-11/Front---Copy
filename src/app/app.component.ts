import { Component, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from './services/auth.service';
import { Observable, map } from 'rxjs';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatIconModule,
    MatListModule,
    MatMenuModule,
    MatBadgeModule,
    MatDividerModule
  ],
  template: `
    <div *ngIf="isLoggedIn$ | async; else loginView" class="app-container">
      <!-- Modern Header -->
      <mat-toolbar class="modern-toolbar">
        <button
          type="button"
          aria-label="Toggle sidenav"
          mat-icon-button
          class="menu-button"
          (click)="drawer.toggle()">
          <mat-icon>menu</mat-icon>
        </button>
        
        <div class="toolbar-brand">
          <mat-icon class="brand-icon">account_balance</mat-icon>
          <span class="brand-text">Billing System</span>
        </div>
        
        <div class="toolbar-spacer"></div>
        
        <!-- Notification Button -->
        <button mat-icon-button class="notification-button">
          <mat-icon matBadge="3" matBadgeColor="accent" matBadgeSize="small">notifications</mat-icon>
        </button>
        
        <!-- User Menu -->
        <button mat-icon-button [matMenuTriggerFor]="userMenu" class="user-button">
          <div class="user-avatar">
            <mat-icon>account_circle</mat-icon>
          </div>
        </button>
        <mat-menu #userMenu="matMenu" class="user-menu">
          <div class="user-info">
            <div class="user-avatar-large">
              <mat-icon>account_circle</mat-icon>
            </div>
            <div class="user-details">
              <span class="username">{{ (user$ | async)?.username }}</span>
              <span class="user-role">Administrator</span>
            </div>
          </div>
          <mat-divider></mat-divider>
          <button mat-menu-item (click)="logout()" class="logout-button">
            <mat-icon>logout</mat-icon>
            <span>Sign Out</span>
          </button>
        </mat-menu>
      </mat-toolbar>

      <!-- Sidebar Navigation -->
      <mat-sidenav-container class="sidenav-container">
        <mat-sidenav #drawer class="modern-sidenav" [opened]="isDesktop" [mode]="sidenavMode">
          <div class="sidenav-header">
            <h3>Navigation</h3>
          </div>
          
          <mat-nav-list class="nav-list">
            <a mat-list-item 
               routerLink="/dashboard" 
               routerLinkActive="active"
               class="nav-item"
               (click)="closeSidenavOnMobile()">
              <div class="nav-item-content">
                <mat-icon class="nav-icon">dashboard</mat-icon>
                <span class="nav-text">Dashboard</span>
              </div>
              <div class="nav-indicator"></div>
            </a>
            
            <a mat-list-item 
               routerLink="/companies" 
               routerLinkActive="active"
               class="nav-item"
               (click)="closeSidenavOnMobile()">
              <div class="nav-item-content">
                <mat-icon class="nav-icon">business</mat-icon>
                <span class="nav-text">Companies</span>
              </div>
              <div class="nav-indicator"></div>
            </a>
            
            <a mat-list-item 
               routerLink="/workers" 
               routerLinkActive="active"
               class="nav-item"
               (click)="closeSidenavOnMobile()">
              <div class="nav-item-content">
                <mat-icon class="nav-icon">people</mat-icon>
                <span class="nav-text">Workers</span>
              </div>
              <div class="nav-indicator"></div>
            </a>
            
            <a mat-list-item 
               routerLink="/worker-classes" 
               routerLinkActive="active"
               class="nav-item"
               (click)="closeSidenavOnMobile()">
              <div class="nav-item-content">
                <mat-icon class="nav-icon">category</mat-icon>
                <span class="nav-text">Worker Classes</span>
              </div>
              <div class="nav-indicator"></div>
            </a>
            
            <a mat-list-item 
               routerLink="/limits" 
               routerLinkActive="active"
               class="nav-item"
               (click)="closeSidenavOnMobile()">
              <div class="nav-item-content">
                <mat-icon class="nav-icon">account_balance</mat-icon>
                <span class="nav-text">Billing Limits</span>
              </div>
              <div class="nav-indicator"></div>
            </a>
            
            <a mat-list-item 
               routerLink="/limit-resolution" 
               routerLinkActive="active"
               class="nav-item"
               (click)="closeSidenavOnMobile()">
              <div class="nav-item-content">
                <mat-icon class="nav-icon">analytics</mat-icon>
                <span class="nav-text">Limit Resolution</span>
              </div>
              <div class="nav-indicator"></div>
            </a>
          </mat-nav-list>
        </mat-sidenav>

        <mat-sidenav-content class="main-content">
          <div class="content-wrapper">
            <router-outlet></router-outlet>
          </div>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>

    <ng-template #loginView>
      <div class="login-wrapper">
        <router-outlet></router-outlet>
      </div>
    </ng-template>
  `,
  styles: [`
    .app-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* Modern Toolbar */
    .modern-toolbar {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
      color: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      z-index: 1000;
      height: 64px;
      padding: 0 16px;
    }

    .toolbar-brand {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: 16px;
    }

    .brand-icon {
      font-size: 28px;
      width: 28px;
      height: 28px;
    }

    .brand-text {
      font-size: 20px;
      font-weight: 600;
      letter-spacing: 0.5px;
    }

    .menu-button {
      margin-right: 8px;
      transition: var(--transition);
    }

    .menu-button:hover {
      background-color: rgba(255, 255, 255, 0.1);
      transform: scale(1.1);
    }

    .toolbar-spacer {
      flex: 1 1 auto;
    }

    .notification-button, .user-button {
      transition: var(--transition);
      margin-left: 8px;
    }

    .notification-button:hover, .user-button:hover {
      background-color: rgba(255, 255, 255, 0.1);
      transform: scale(1.05);
    }

    .user-avatar mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }

    /* Enhanced User Menu */
    .user-menu {
      margin-top: 8px;
      border-radius: var(--border-radius-lg);
      box-shadow: var(--card-shadow-hover);
    }

    .user-info {
      display: flex;
      align-items: center;
      padding: 16px;
      gap: 12px;
      background: linear-gradient(135deg, var(--neutral-50) 0%, var(--neutral-100) 100%);
    }

    .user-avatar-large mat-icon {
      font-size: 40px;
      width: 40px;
      height: 40px;
      color: var(--primary-color);
    }

    .user-details {
      display: flex;
      flex-direction: column;
    }

    .username {
      font-weight: 600;
      color: var(--primary-dark);
      font-size: 14px;
    }

    .user-role {
      font-size: 12px;
      color: var(--neutral-500);
    }

    .logout-button {
      color: var(--error-color);
      transition: var(--transition);
    }

    .logout-button:hover {
      background-color: rgba(239, 68, 68, 0.1);
    }

    /* Modern Sidenav */
    .sidenav-container {
      flex: 1;
      background-color: var(--background-color);
    }

    .modern-sidenav {
      width: 280px;
      background: var(--surface-color);
      border-right: 1px solid var(--neutral-200);
      box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
    }

    .sidenav-header {
      padding: 24px 20px 16px;
      border-bottom: 1px solid var(--neutral-200);
      background: linear-gradient(135deg, var(--neutral-50) 0%, var(--neutral-100) 100%);
    }

    .sidenav-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--primary-dark);
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    /* Enhanced Navigation */
    .nav-list {
      padding: 16px 0;
    }

    .nav-item {
      margin: 4px 16px;
      border-radius: var(--border-radius);
      transition: var(--transition);
      position: relative;
      overflow: hidden;
      min-height: 48px !important;
      height: 48px !important;
    }

    .nav-item:hover {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.08) 0%, rgba(30, 64, 175, 0.04) 100%);
      transform: translateX(4px);
    }

    .nav-item.active {
      background: linear-gradient(135deg, rgba(59, 130, 246, 0.12) 0%, rgba(30, 64, 175, 0.08) 100%);
      color: var(--primary-color);
      font-weight: 600;
    }

    .nav-item.active .nav-indicator {
      width: 4px;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-light) 100%);
    }

    .nav-item-content {
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
      padding: 0 16px;
    }

    .nav-icon {
      font-size: 20px;
      width: 20px;
      height: 20px;
      color: var(--neutral-500);
      transition: var(--transition);
    }

    .nav-item:hover .nav-icon,
    .nav-item.active .nav-icon {
      color: var(--primary-color);
      transform: scale(1.1);
    }

    .nav-text {
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.3px;
    }

    .nav-indicator {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 0;
      background: transparent;
      transition: var(--transition);
      border-radius: 0 4px 4px 0;
    }

    /* Main Content */
    .main-content {
      background-color: var(--background-color);
    }

    .content-wrapper {
      padding: 24px;
      min-height: 100%;
      animation: fadeIn 0.5s ease-out;
    }

    .login-wrapper {
      height: 100vh;
      width: 100vw;
    }

    /* Responsive Styles */
    @media (max-width: 768px) {
      .modern-toolbar {
        padding: 0 12px;
      }
      
      .brand-text {
        display: none;
      }
      
      .content-wrapper {
        padding: 16px;
      }
      
      .modern-sidenav {
        width: 260px;
      }
    }

    @media (max-width: 480px) {
      .content-wrapper {
        padding: 12px;
      }
    }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  @ViewChild('drawer') drawer!: MatSidenav;
  
  title = 'Billing System';
  isLoggedIn$: Observable<boolean>;
  user$: Observable<any>;
  isDesktop = false;
  sidenavMode: 'side' | 'over' = 'side';

  constructor(
    private authService: AuthService,
    private router: Router,
    private breakpointObserver: BreakpointObserver
  ) {
    this.isLoggedIn$ = this.authService.token$.pipe(
      map(token => !!token)
    );
    this.user$ = this.authService.user$;
  }

  ngOnInit() {
    // Handle responsive design
    this.breakpointObserver.observe([Breakpoints.Web, Breakpoints.Tablet])
      .subscribe(result => {
        this.isDesktop = result.matches;
        this.sidenavMode = this.isDesktop ? 'side' : 'over';
      });
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  closeSidenavOnMobile() {
    if (!this.isDesktop && this.drawer) {
      this.drawer.close();
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}