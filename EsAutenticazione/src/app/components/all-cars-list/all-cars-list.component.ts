import { Component, OnInit } from '@angular/core';
import { CarService } from "../../services/car.service";
import { AutomobileDTO, MessageDTO } from "../../models/automobile.interface";
import { AuthService } from "../../services/auth.service";
import { Router } from '@angular/router';
import {HttpErrorResponse} from "@angular/common/http";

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

  constructor(private carService: CarService, public authService: AuthService, private router: Router) { }

  ngOnInit(): void
  {
    this.fetchAllCars();
  }

  fetchAllCars(): void
  {
    this.isLoading = true;
    this.errorMessage = '';
    this.allCars = [];

    this.carService.getAllCars().subscribe({
      next: (response) =>
      {
        if (Array.isArray(response))
        {
          this.allCars = response;
          if (this.allCars.length === 0)
          {
            this.errorMessage = 'Nessuna automobile trovata nel sistema.';
          }
        }
        else
        {
          if (response && 'message' in response)
          {
            this.errorMessage = response.message;
          }
          else
          {
            this.errorMessage = 'Errore durante il recupero delle auto.';
          }
        }
        this.isLoading = false;
      },
      error: (err) =>
      {
        this.errorMessage = 'Errore di rete o server durante il recupero delle auto.';
        console.error('Errore nel fetch di tutte le auto:', err);
        this.isLoading = false;
      }
    });
  }

  viewCarDetails(car: AutomobileDTO): void
  {
    console.log('Visualizza dettagli per auto:', car);
    alert(`Dettagli Auto:\nMarca: ${car.marca}\nModello: ${car.modello}\nTarga: ${car.targa}\nPrezzo: ${car.prezzo} EUR/giorno`);
  }

  editCar(car: AutomobileDTO): void
  {
    console.log('Modifica auto:', car);
    this.router.navigate(['/admin/car-management'], { queryParams: { targa: car.targa } });
  }

  deleteCar(targa: string): void
  {
    if (confirm(`Sei sicuro di voler eliminare l'auto con targa ${targa}?`))
    {
      this.carService.deleteCar(targa).subscribe({
        next: (response: string) =>
        {
          if (response)
          {
            try
            {
              const messageDTO: MessageDTO = JSON.parse(response);
              if (messageDTO.code === 200)
              {
                this.successMessage = messageDTO.message;
              }
              else
              {
                this.errorMessage = messageDTO.message;
              }
            }
            catch (e)
            {
              this.successMessage = `Automobile ${targa} eliminata con successo.`;
              console.warn('Impossibile parsare la risposta di deleteCar come JSON, trattato come successo:', response);
            }
          }
          else
          {
            this.successMessage = `Automobile ${targa} eliminata con successo (risposta vuota dal server).`;
          }
          this.fetchAllCars();
        },
        error: (err: HttpErrorResponse) =>
        {
          this.errorMessage = `Errore durante l'eliminazione dell'auto: ${err.status} - ${err.error?.message || err.message || 'Errore sconosciuto'}`;
          console.error('Errore deleteCar:', err);
        }
      });
    }
  }

  rentCar(car: AutomobileDTO): void
  {
    console.log('Noleggia auto:', car);
    this.router.navigate(['/user/rent-car'], { queryParams: { targa: car.targa } });
  }
}
