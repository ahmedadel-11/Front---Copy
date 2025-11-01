import { Routes } from '@angular/router';
import { CompaniesComponent } from './components/companies/companies.component';
import { WorkersComponent } from './components/workers/workers.component';
import { WorkerDetailComponent } from './components/workers/worker-detail.component';
import { WorkerClassesComponent } from './components/worker-classes/worker-classes.component';
import { LimitResolutionComponent } from './components/limit-resolution/limit-resolution.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'companies', component: CompaniesComponent, canActivate: [AuthGuard] },
  { path: 'workers', component: WorkersComponent, canActivate: [AuthGuard] },
  { path: 'workers/:id', component: WorkerDetailComponent, canActivate: [AuthGuard] },
  { path: 'worker-classes', component: WorkerClassesComponent, canActivate: [AuthGuard] },
  { path: 'limit-resolution', component: LimitResolutionComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '/login' }
];