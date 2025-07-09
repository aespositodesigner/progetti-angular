import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { DateControllerRequest } from "../models/date-controller-request.interface";
import {AutomobileDTO, DisponibilitaDTO, NoleggioDTO} from "../models/automobile.interface";
import {MessageDTO, Noleggio} from "../models/noleggio";
import {MergeNoleggio} from "../models/merge-noleggio";
import {FotoRequest, MergeAutomobile} from "../models/car-management";

const BASE_URL = 'http://localhost:8080/autonoleggio';

const CarUrl =
  {
    findAllAvailableCars: () => `${BASE_URL}/all/automobile/findDisponibilita`,
    findDisponibilitaByTargaAndMonth: () => `${BASE_URL}/all/noleggio/findDisponibilita`,

    findAllCarsLogged: () => `${BASE_URL}/logged/automobile/findAll`,
    findAllRentalsLogged: () => `${BASE_URL}/logged/noleggio/findAll`,
    findByTargaUser: (targa: string) => `${BASE_URL}/utente/automobile/find/${targa}`,

    addCarAdmin: () => `${BASE_URL}/admin/automobile/add`,
    updateCarAdmin: () => `${BASE_URL}/admin/automobile/modify`,
    deleteCarAdmin: (targa: string) => `${BASE_URL}/admin/automobile/delete/${targa}`,
    addFotoAdmin: () => `${BASE_URL}/admin/foto/add`,
    deleteFotoAdmin: () => `${BASE_URL}/admin/foto/delete`,

    rentCarUser: () => `${BASE_URL}/utente/noleggio/add`,
    getInvoiceUser: (id: number) => `${BASE_URL}/utente/noleggio/getFattura/${id}`,
  };

@Injectable({
  providedIn: 'root'
})
export class CarService {
  constructor(private http: HttpClient) { }

  getAvailableCars(request: DateControllerRequest): Observable<AutomobileDTO[] | MessageDTO>
  {
    return this.http.post<AutomobileDTO[]>(CarUrl.findAllAvailableCars(), request).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Si è verificato un errore durante la ricerca delle auto disponibili.';
        if (error.status === 400 && error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        else if (error.status === 405)
        {
          errorMessage = 'Metodo non consentito per la richiesta di auto disponibili.';
        }
        else if (error.status === 404)
        {
          errorMessage = 'Nessuna auto disponibile trovata per le date selezionate.';
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato. Effettua il login o verifica i permessi.';
        }
        console.error('Errore getAvailableCars:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  rentCar(rentalDetails: MergeNoleggio): Observable<NoleggioDTO | MessageDTO>
  {
    return this.http.post<NoleggioDTO>(CarUrl.rentCarUser(), rentalDetails).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante il noleggio dell\'auto.';
        if (error.status === 400 && error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato. Effettua il login come utente standard.';
        }
        else if (error.status === 404 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 409 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        console.error('Errore rentCar:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  getAllCars(): Observable<AutomobileDTO[] | MessageDTO>
  {
    return this.http.get<AutomobileDTO[]>(CarUrl.findAllCarsLogged()).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Si è verificato un errore durante il recupero di tutte le auto.';
        if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato a visualizzare tutte le auto.';
        }
        else if (error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        console.error('Errore getAllCars:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  getDisponibilita(targa: string, mese: number): Observable<DisponibilitaDTO | MessageDTO>
  {
    console.warn("Metodo 'getDisponibilita' chiamato ma non attualmente utilizzato nel componente user-rentals-list.");
    const request = { targa, mese };
    return this.http.post<DisponibilitaDTO>(CarUrl.findDisponibilitaByTargaAndMonth(), request).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Si è verificato un errore durante il recupero della disponibilità.';
        if (error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        else if (error.status === 404)
        {
          errorMessage = 'Automobile non trovata per la disponibilità.';
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato a visualizzare la disponibilità.';
        }
        console.error('Errore getDisponibilita:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  addCar(car: MergeAutomobile): Observable<AutomobileDTO | MessageDTO>
  {
    return this.http.post<AutomobileDTO>(CarUrl.addCarAdmin(), car).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante l\'aggiunta dell\'automobile.';
        if (error.status === 409 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 400 && error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato ad aggiungere automobili.';
        }
        console.error('Errore addCar:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  updateCar(car: MergeAutomobile): Observable<AutomobileDTO | MessageDTO>
  {
    return this.http.put<AutomobileDTO>(CarUrl.updateCarAdmin(), car).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante la modifica dell\'automobile.';
        if (error.status === 409 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 404 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        } else if (error.status === 400 && error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato a modificare automobili.';
        }
        console.error('Errore updateCar:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  deleteCar(targa: string): Observable<string>
  {
    const url = CarUrl.deleteCarAdmin(targa);
    return this.http.delete(url, { responseType: 'text' }).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante l\'eliminazione dell\'automobile.';
        if (error.status === 404 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato ad eliminare automobili.';
        }
        else if (error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        console.error('Errore deleteCar:', error);
        return of(errorMessage);
      })
    );
  }

  addFoto(request: FotoRequest): Observable<MessageDTO>
  {
    return this.http.post<any>(CarUrl.addFotoAdmin(), request).pipe(
      map(() => ({ code: 200, message: 'Foto aggiunta con successo.' })),
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante l\'aggiunta della foto.';
        if (error.status === 409 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 404 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 400 && error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato ad aggiungere foto.';
        }
        console.error('Errore addFoto:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  getAllUserRentals(): Observable<Noleggio[] | MessageDTO>
  {
    return this.http.get<Noleggio[]>(CarUrl.findAllRentalsLogged()).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante il recupero dei noleggi utente.';
        if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato a visualizzare i noleggi.';
        }
        else if (error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        console.error('Errore getAllUserRentals:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  downloadInvoice(rentalId: number): Observable<Blob | MessageDTO>
  {
    return this.http.post(CarUrl.getInvoiceUser(rentalId), {},
      {
      responseType: 'blob'
    }).pipe(
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante il download della fattura.';
        if (error.status === 404 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato a scaricare la fattura.';
        }
        else if (error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        console.error('Errore downloadInvoice:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }

  deleteFoto(request: FotoRequest): Observable<MessageDTO>
  {
    return this.http.post<any>(CarUrl.deleteFotoAdmin(), request).pipe(
      map(() => ({ code: 200, message: 'Foto eliminata con successo.' })),
      catchError((error: HttpErrorResponse) =>
      {
        let errorMessage = 'Errore durante l\'eliminazione della foto.';
        if (error.status === 409 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 404 && error.error && error.error.message)
        {
          errorMessage = error.error.message;
        }
        else if (error.status === 400 && error.error && error.error.message)
        {
          if (Array.isArray(error.error.message))
          {
            errorMessage = error.error.message.join('; ');
          }
          else
          {
            errorMessage = error.error.message;
          }
        }
        else if (error.status === 401 || error.status === 403)
        {
          errorMessage = 'Non autorizzato ad eliminare foto.';
        }
        console.error('Errore deleteFoto:', error);
        return of({ code: error.status, message: errorMessage });
      })
    );
  }
}
