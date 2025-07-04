import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timer } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductionService
{
  // **** L'URL BASE BACKEND SPRING BOOT ****
  private baseUrl = 'http://localhost:8080/api/production_monitor_backend';

  constructor(private http: HttpClient) { }

  getKpis(): Observable<any>
  {
    return timer(0, 2000).pipe(
      switchMap(() => this.http.get(`${this.baseUrl}/kpis`))
    );
  }

  getTemperatureHistory(): Observable<any[]>
  {
    return this.http.get<any[]>(`${this.baseUrl}/temperatures/history`);
  }
}
