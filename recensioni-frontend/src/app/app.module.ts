import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { JwtModule } from '@auth0/angular-jwt';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { ProductDetailComponent } from './products/product-detail/product-detail.component';
import { ProfileComponent } from './user/profile/profile.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ProductFormComponent } from './products/product-form/product-form.component';
import { ReviewFormComponent } from './reviews/review-form/review-form.component';
import { CommentFormComponent } from './comments/comment-form/comment-form.component';
import { UserManagementComponent } from './admin/user-management/user-management.component';
import { ReviewCardComponent } from './reviews/review-card/review-card.component';
import { CommentListComponent } from './comments/comment-list/comment-list.component';
import { AuthInterceptor } from './_helpers/auth.interceptor';
import { ReviewModerationComponent } from './admin/review-moderation/review-moderation.component';
import {ToastrModule} from "ngx-toastr";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {FaIconComponent, FaIconLibrary} from "@fortawesome/angular-fontawesome";
import {
  faCheckCircle, faClipboardCheck, faEdit,
  faPlus,
  faSignInAlt,
  faSignOutAlt, faTrash,
  faUser,
  faUserPlus,
  faUsers
} from "@fortawesome/free-solid-svg-icons";
import {faSearch} from "@fortawesome/free-solid-svg-icons/faSearch";
import {faBox} from "@fortawesome/free-solid-svg-icons/faBox";
import {faCog} from "@fortawesome/free-solid-svg-icons/faCog";

export function tokenGetter() {return localStorage.getItem('jwt_token');}

let FontAwesomeModule;

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    ProductListComponent,
    ProductDetailComponent,
    ProfileComponent,
    NavbarComponent,
    ProductFormComponent,
    ReviewFormComponent,
    CommentFormComponent,
    UserManagementComponent,
    ReviewCardComponent,
    CommentListComponent,
    ReviewModerationComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
    FontAwesomeModule,
    ReactiveFormsModule,
    JwtModule.forRoot({
      config:
        {
          tokenGetter: tokenGetter,
          allowedDomains: ['localhost:8080'],
          disallowedRoutes: ['localhost:8080/recensioni/api/auth/login', 'localhost:8080/recensioni/api/auth/register'],
        }
    }),
    FaIconComponent
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass:AuthInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule
{
  constructor(library: FaIconLibrary)
  {
    library.addIcons(
      faUser,
      faSignInAlt,
      faUserPlus,
      faSignOutAlt,
      faPlus,
      faUsers,
      faCheckCircle,
      faBox,
      faCog,
      faClipboardCheck,
      faEdit,
      faTrash,
      faSearch
    );
  }
}
