import { Component, OnInit } from '@angular/core';
import { CarService } from "../../services/car.service";
import { AutomobileDTO, MessageDTO, NoleggioDTO } from "../../models/automobile.interface";
import { AuthService } from "../../services/auth.service";
import { Router } from '@angular/router';
import { HttpErrorResponse } from "@angular/common/http";
import { forkJoin } from 'rxjs';
import { RentalService } from '../../services/rental.service';
import { MatDialog } from '@angular/material/dialog';
import {ConfirmationDialogComponent} from "../confirmation-dialog/confirmation-dialog.component";
import {CarDetailsDialogComponent} from "../car-details-dialog/car-details-dialog.component";


@Component({
  selector: 'app-all-cars-list',
  templateUrl: './all-cars-list.component.html',
  styleUrls: ['./all-cars-list.component.css']
})
export class AllCarsListComponent implements OnInit
{
  allCars: AutomobileDTO[] = [];
  errorMessage: string = '';
  successMessage: string = '';
  isLoading: boolean = true;

  allRentals: NoleggioDTO[] = [];

  constructor(
    private carService: CarService,
    public authService: AuthService,
    private router: Router,
    private rentalService: RentalService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void
  {
    this.fetchAllCarsAndRentals();
  }

  fetchAllCarsAndRentals(): void
  {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.allCars = [];
    this.allRentals = [];

    forkJoin({
      cars: this.carService.getAllCars(),
      rentals: this.rentalService.getAllRentalsAdmin()
    }).subscribe({
      next: ({ cars, rentals }) =>
      {
        if (Array.isArray(cars))
        {
          this.allCars = cars;
          if (this.allCars.length === 0)
          {
            this.errorMessage = 'Nessuna automobile trovata nel sistema.';
          }
        }
        else if (cars && 'message' in cars)
        {
          this.errorMessage = cars.message;
        }
        else
        {
          this.errorMessage = 'Errore sconosciuto durante il recupero delle auto.';
        }

        if (Array.isArray(rentals))
        {
          this.allRentals = rentals;
        }
        else if (rentals && 'message' in rentals)
        {
          console.warn('Errore durante il recupero dei noleggi:', rentals.message);
        }
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) =>
      {
        this.errorMessage = `Errore di rete o server durante il recupero dei dati: ${err.message || err.error?.message || 'Errore sconosciuto'}`;
        console.error('Errore nel fetch di auto e noleggi:', err);
        this.isLoading = false;
      }
    });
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

  editCar(car: AutomobileDTO): void
  {
    console.log('Modifica auto:', car);
    this.router.navigate(['/admin/car-management'], { queryParams: { targa: car.targa } });
  }

  deleteCar(targa: string): void
  {
    this.clearMessages();

    if (this.hasAssociatedRentals(targa))
    {
      this.errorMessage = 'Impossibile eliminare: l\'auto ha noleggi associati.';
      return;
    }

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Conferma Eliminazione Auto',
        message: `Sei sicuro di voler eliminare l'auto con targa ${targa}?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) { // Se l'utente ha confermato (result è true)
        this.carService.deleteCar(targa).subscribe({
          next: (response: any) =>
          {
            this.successMessage = response || `Automobile ${targa} eliminata con successo.`;
            this.fetchAllCarsAndRentals(); // Ricarica la lista dopo l'eliminazione
          },
          error: (err: Error) =>
          {
            this.errorMessage = err.message;
            console.error('Errore deleteCar:', err);
          }
        });
      } else {
        this.successMessage = 'Eliminazione annullata.'; // Messaggio se l'utente annulla
      }
    });
  }

  rentCar(car: AutomobileDTO): void
  {
    console.log('Noleggia auto:', car);
    this.router.navigate(['/user/rent-car'], { queryParams: { targa: car.targa } });
  }

  hasAssociatedRentals(targa: string): boolean
  {
    return this.allRentals.some(rental => rental.automobileDTO.targa === targa);
  }

  clearMessages(): void
  {
    this.successMessage = '';
    this.errorMessage = '';
  }
}
