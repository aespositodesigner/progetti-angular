import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from "./features/auth/login/login.component";
import { RegisterComponent } from "./features/auth/register/register.component";
import { HomePageComponent } from './features/home/home-page/home-page.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard/admin-dashboard.component';
import { EmployeeDashboardComponent } from './features/employee/employee-dashboard/employee-dashboard.component';
import { ClienteDashboardComponent } from './features/cliente/cliente-dashboard/cliente-dashboard.component';
import {AuthGuard} from "./core/guards/auth.guard";
import {RoleGuard} from "./core/guards/role.guard";


export const routes: Routes =
  [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
      path: 'home',
      component: HomePageComponent,
      canActivate: [AuthGuard]
    },
    {
      path: 'cliente-dashboard',
      component: ClienteDashboardComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { roles: ['CLIENTE', 'IMPIEGATO', 'ADMIN'] }
    },
    {
      path: 'impiegato-dashboard',
      component: EmployeeDashboardComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { roles: ['IMPIEGATO', 'ADMIN'] }
    },
    {
      path: 'admin-dashboard',
      component: AdminDashboardComponent,
      canActivate: [AuthGuard, RoleGuard],
      data: { roles: ['ADMIN'] }
    },
    { path: '**', redirectTo: '/login' }
  ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
