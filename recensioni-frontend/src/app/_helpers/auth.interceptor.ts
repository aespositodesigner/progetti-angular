import { Injectable } from '@angular/core';
import {HttpRequest, HttpHandler, HttpEvent, HttpInterceptor} from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../_services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor
{
  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>>
  {
    const token = this.authService.getToken();
    const isApiUrl = request.url.startsWith('http://localhost:8080/');

    if (token && isApiUrl && !request.url.includes('/api/auth/login') && !request.url.includes('/api/auth/register'))
    {
      request = request.clone({
        setHeaders:
          {
            Authorization: `Bearer ${token}`
          }
      });
    }

    return next.handle(request);
  }
}
