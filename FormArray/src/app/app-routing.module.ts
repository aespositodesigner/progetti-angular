import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth.guard';
import {StudentiListComponent} from "./components/studenti-list/studenti-list.component";
import {LandingPageComponent} from "./components/landing-page/landing-page.component";
import {LoginComponent} from "./components/login/login.component";
import {RegisterComponent} from "./components/register/register.component";
import {StudenteFormComponent} from "./components/studente-form/studente-form.component";
import {EsameDetailComponent} from "./components/esame-detail/esame-detail.component";

const routes: Routes = [
  { path: '', component: LandingPageComponent, pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'studenti', component: StudentiListComponent, canActivate: [AuthGuard] },
  { path: 'studenti/nuovo', component: StudenteFormComponent, canActivate: [AuthGuard] },
  { path: 'studenti/:id', component: StudenteFormComponent, canActivate: [AuthGuard] },
  { path: 'studenti/:studenteId/esami/:esameId', component: EsameDetailComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
