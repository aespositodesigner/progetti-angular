import { Component, OnInit } from '@angular/core';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { DateControllerRequest } from "../../models/date-controller-request.interface";
import { AutomobileDTO, MessageDTO } from "../../models/automobile.interface";
import { CarService } from "../../services/car.service";
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Ruolo } from '../../models/ruolo.enum';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';
import { MergeNoleggio } from "../../models/merge-noleggio";
import {CarDetailsDialogComponent} from "../car-details-dialog/car-details-dialog.component";

@Component({
  selector: 'app-car-list',
  templateUrl: './car-list.component.html',
  styleUrls: ['./car-list.component.css']
})
export class CarListComponent implements OnInit
{
  cars: AutomobileDTO[] = [];
  errorMessage: string = '';
  successMessage: string = '';
  startDate: Date | null = null;
  endDate: Date | null = null;
  isLoading: boolean = true;
  isUserLoggedIn: boolean = false;
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalItems: number = 0;
  pageSizeOptions: number[] = [5, 10, 20, 50];

  constructor(
    private carService: CarService,
    private router: Router,
    private authService: AuthService,
    public dialog: MatDialog // MatDialog è già iniettato
  ) { }

  ngOnInit(): void
  {
    this.isLoading = false;
    this.isUserLoggedIn = this.authService.isLoggedIn();
  }

  onStartDateChange(event: MatDatepickerInputEvent<Date>): void
  {
    this.startDate = event.value;
    this.clearMessages();
  }

  onEndDateChange(event: MatDatepickerInputEvent<Date>): void
  {
    this.endDate = event.value;
    this.clearMessages();
  }

  checkAndFetchCars(): void
  {
    this.errorMessage = '';
    this.successMessage = '';
    this.cars = [];
    this.isLoading = true;

    if (this.startDate && this.endDate)
    {
      if (this.startDate.getTime() >= this.endDate.getTime())
      {
        this.errorMessage = 'La data di inizio deve essere precedente alla data di fine.';
        this.isLoading = false;
        return;
      }

      const request: DateControllerRequest =
        {
          dataInizio: this.formatDateForBackend(this.startDate),
          dataFine: this.formatDateForBackend(this.endDate)
        };

      this.carService.getAvailableCars(request).subscribe({
        next: (response) =>
        {
          if (Array.isArray(response)
          ) {
            this.cars = response;
            this.totalItems = this.cars.length;

            if (this.cars.length === 0)
            {
              this.successMessage = 'Nessuna automobile disponibile per il periodo selezionato.';
            }
            else
            {
              this.successMessage = `Trovate ${this.cars.length} automobili disponibili.`;
            }
          }
          else
          {
            this.errorMessage = response.message;
          }
          this.isLoading = false;
        },
        error: (err) =>
        {
          if (err.error && err.error.message && Array.isArray(err.error.message))
          {
            this.errorMessage = err.error.message.join('; ');
          }
          else if (err.error && err.error.message)
          {
            this.errorMessage = err.error.message;
          }
          else
          {
            this.errorMessage = 'Errore di rete o server durante la ricerca.';
          }
          console.error('Errore nel fetch delle auto disponibili:', err);
          this.isLoading = false;
        }
      });
    }
    else
    {
      this.isLoading = false;
      this.errorMessage = 'Seleziona sia la data di inizio che la data di fine.';
    }
  }

  onPageChange(event: any): void
  {
    this.currentPage = event.pageIndex + 1;
    this.itemsPerPage = event.pageSize;
  }

  get paginatedCars(): AutomobileDTO[]
  {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.cars.slice(startIndex, startIndex + this.itemsPerPage);
  }

  viewCarDetails(car: AutomobileDTO): void
  {
    this.dialog.open(CarDetailsDialogComponent,
      {
      width: '850px',
      maxWidth: '90vw',
      data: car
    });
  }


  onRentCar(car: AutomobileDTO): void
  {
    this.clearMessages();

    if (!this.authService.isLoggedIn())
    {
      this.errorMessage = 'Devi essere loggato per noleggiare un\'auto.';
      this.router.navigate(['/login']);
      return;
    }

    if (!this.authService.hasRole(Ruolo.UTENTE_STANDARD)) {
      this.errorMessage = 'Solo gli utenti standard possono noleggiare un\'auto.';
      return;
    }

    if (!this.startDate || !this.endDate)
    {
      this.errorMessage = 'Seleziona prima le date di inizio e fine noleggio.';
      return;
    }

    const dialogRef = this.dialog.open(ConfirmationDialogComponent,
      {
        width: '350px',
        data:
          {
            title: 'Conferma Noleggio',
            message: `Vuoi noleggiare la ${car.marca} ${car.modello} (${car.targa}) dal ${this.startDate.toLocaleDateString()} al ${this.endDate.toLocaleDateString()} per ${car.prezzo}€ al giorno?`
          }
      });

    dialogRef.afterClosed().subscribe(result =>
    {
      if (result)
      {
        this.isLoading = true;

        const rentalRequest: MergeNoleggio =
          {
            idAutomobile: car.id!,
            targa: car.targa,
            dataInizio: this.formatDateForBackend(this.startDate!),
            dataFine: this.formatDateForBackend(this.endDate!)
          };

        this.carService.rentCar(rentalRequest).subscribe({
          next: (response) =>
          {
            this.successMessage = 'Auto noleggiata con successo!';
            console.log('Noleggio effettuato:', response);
            this.isLoading = false;
            this.router.navigate(['/user/my-rentals']);
          },
          error: (err) =>
          {
            if (err.error && err.error.message && Array.isArray(err.error.message))
            {
              this.errorMessage = err.error.message.join('; ');
            }
            else if (err.error && err.error.message)
            {
              this.errorMessage = err.error.message;
            }
            else
            {
              this.errorMessage = 'Errore durante il noleggio dell\'auto. Riprova.';
            }
            console.error('Errore noleggio auto:', err);
            this.isLoading = false;
          }
        });
      }
      else
      {
        this.successMessage = 'Noleggio annullato.';
      }
    });
  }

  private formatDateForBackend(date: Date): string
  {
    const d = new Date(date);
    const now = new Date();

    if (d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate())
    {
      d.setHours(now.getHours(), now.getMinutes() + 5, now.getSeconds(), now.getMilliseconds());
    }
    else
    {
      d.setUTCHours(0, 0, 0, 0);
    }
    return d.toISOString();
  }

  clearMessages(): void
  {
    this.successMessage = '';
    this.errorMessage = '';
  }
}
