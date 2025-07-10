import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from "./components/home/home.component";
import { LoginFormComponent } from "./components/login-form/login-form.component";
import { AdminDashboardComponent } from "./components/admin-dashboard/admin-dashboard.component";
import { UserDashboardComponent } from "./components/user-dashboard/user-dashboard.component";
import { Ruolo } from "./models/ruolo.enum";
// import { AuthGuard } from "./guards/auth.guard";
import { RegisterFormComponent } from "./components/register-form/register-form.component";
import { AllCarsListComponent } from "./components/all-cars-list/all-cars-list.component";
import { AdminCarManagementComponent } from "./admin-car-management/admin-car-management.component";
import { CarListComponent } from "./components/car-list/car-list.component";
import { AdminRentalsManagementComponent } from "./components/admin-rentals-management/admin-rentals-management.component";
import { UserRentalsListComponent } from "./components/user-rentals-list/user-rentals-list.component";
import { roleGuard } from "./guards/role.guard";

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'login', component: LoginFormComponent },
  { path: 'register', component: RegisterFormComponent },
  { path: 'home', component: HomeComponent },
  {
    path: 'all-cars',
    component: AllCarsListComponent,
  },
  {
    path: 'available-cars',
    component: CarListComponent,
    // canActivate: [roleGuard]
  },
  {
    path: 'admin-dashboard',
    component: AdminDashboardComponent,
    canActivate: [roleGuard],
    data: { roles: [Ruolo.ADMIN] }
  },
  {
    path: 'admin/car-management',
    component: AdminCarManagementComponent,
    canActivate: [roleGuard],
    data: { roles: [Ruolo.ADMIN] }
  },
  {
    path: 'admin/rentals-management',
    component: AdminRentalsManagementComponent,
    canActivate: [roleGuard],
    data: { roles: [Ruolo.ADMIN] }
  },
  {
    path: 'user-dashboard',
    component: UserDashboardComponent,
    canActivate: [roleGuard],
    data: { roles: [Ruolo.UTENTE_STANDARD] }
  },
  {
    path: 'user/my-rentals',
    component: UserRentalsListComponent,
    canActivate: [roleGuard],
    data: { roles: [Ruolo.UTENTE_STANDARD] }
  },
  {
    path: 'user/rent-car',
    component: CarListComponent,
    canActivate: [roleGuard],
    data: { roles: [Ruolo.UTENTE_STANDARD] }
  },
  {
    path: 'user/car-availability',
    component: CarListComponent,
  },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
