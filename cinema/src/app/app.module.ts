import { NgModule } from '@angular/core';

import {CommonModule} from "@angular/common";
import { HomePageComponent } from './features/home/home-page/home-page.component';
import { AdminDashboardComponent } from './features/admin/admin-dashboard/admin-dashboard.component';
import { EmployeeDashboardComponent } from './features/employee/employee-dashboard/employee-dashboard.component';
import { ClienteDashboardComponent } from './features/cliente/cliente-dashboard/cliente-dashboard.component';

@NgModule({
  declarations: [

  
    HomePageComponent,
        AdminDashboardComponent,
        EmployeeDashboardComponent,
        ClienteDashboardComponent
  ],
  imports: [
    CommonModule,
  ],
  providers: [],
})
export class AppModule { }
