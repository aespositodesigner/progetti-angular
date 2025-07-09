import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { NoleggioDTO, MessageDTO } from "../../models/automobile.interface";

@Component({
  selector: 'app-user-rentals-list',
  templateUrl: './user-rentals-list.component.html',
  styleUrls: ['./user-rentals-list.component.css']
})
export class UserRentalsListComponent implements OnInit
{
  userRentals: NoleggioDTO[] = [];
  isLoading: boolean = false;
  errorMessage: string | null = null;

  private readonly API_BASE_URL = 'http://localhost:8080/autonoleggio';

  constructor(private http: HttpClient) { }

  ngOnInit(): void
  {
    this.loadUserRentals();
  }

  loadUserRentals(): void
  {
    this.isLoading = true;
    this.errorMessage = null;

    const url = `${this.API_BASE_URL}/logged/noleggio/findAll`; // Updated URL

    this.http.get<NoleggioDTO[]>(url)
      .pipe(
        catchError((error: HttpErrorResponse) =>
        {
          console.error('Errore dettagliato durante il caricamento dei noleggi:', error);

          let userMessage = 'Errore sconosciuto durante il caricamento dei noleggi.';
          if (error.error instanceof ErrorEvent)
          {
            userMessage = `Errore di rete: ${error.error.message}`;
          }
          else
          {
            if (error.status === 0)
            {
              userMessage = 'Impossibile connettersi al server. Controlla che il backend sia in esecuzione e che le impostazioni CORS siano corrette.';
            }
            else if (error.status === 401 || error.status === 403)
            {
              userMessage = 'Non autorizzato. Assicurati di essere loggato e che il tuo token sia valido.';
            }
            else
            {
              userMessage = `Errore dal server (${error.status}): ${error.error?.message || error.message}`;
            }
          }

          this.errorMessage = userMessage;
          this.isLoading = false;
          return throwError(() => new Error(userMessage));
        })
      )
      .subscribe({
        next: (rentals: NoleggioDTO[]) =>
        {
          console.log('Noleggi ricevuti dal backend:', rentals);
          this.userRentals = rentals;
          this.isLoading = false;
        },
        error: (err) =>
        {
          this.isLoading = false;
          console.error('Subscription error (after catchError):', err);
        }
      });
  }

  downloadInvoice(rentalId: number): void
  {
    this.errorMessage = null;

    // Construct the full URL for invoice download
    const invoiceUrl = `${this.API_BASE_URL}/utente/noleggio/getFattura/${rentalId}`; // Updated URL
    this.http.post(invoiceUrl, {},
      {
        responseType: 'blob'
      })
      .pipe(
        catchError((error: HttpErrorResponse) =>
        {
          console.error('Errore dettagliato durante il download della fattura:', error);
          let userMessage = 'Errore sconosciuto durante il download della fattura.';
          if (error.status === 0)
          {
            userMessage = 'Impossibile connettersi al server per il download della fattura.';
          }
          else if (error.status === 404)
          {
            userMessage = 'Fattura non trovata per questo noleggio.';
          }
          else
          {
            userMessage = `Errore dal server (${error.status}): ${error.error?.message || error.message}`;
          }
          this.errorMessage = userMessage;
          return throwError(() => new Error(userMessage));
        })
      )
      .subscribe({
        next: (blob: Blob) =>
        {
          this.handleDownload(blob, rentalId);
        },
        error: (err) =>
        {
          console.error('Subscription error (after catchError for download):', err);
        }
      });
  }

  private handleDownload(blob: Blob, rentalId: number): void
  {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fattura_noleggio_${rentalId}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }
}
