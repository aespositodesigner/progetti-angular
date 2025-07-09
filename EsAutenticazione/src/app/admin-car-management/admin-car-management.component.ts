import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ActivatedRoute, Router } from '@angular/router';
import { AutomobileDTO, MessageDTO } from "../models/automobile.interface";
import { FotoRequest, MergeAutomobile } from "../models/car-management";
import { CarService } from "../services/car.service";
import { AuthService } from "../services/auth.service";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: 'app-admin-car-management',
  templateUrl: './admin-car-management.component.html',
  styleUrls: ['./admin-car-management.component.css']
})
export class AdminCarManagementComponent implements OnInit
{
  displayedColumns: string[] = ['marca', 'modello', 'targa', 'prezzo', 'actions'];
  allCars: AutomobileDTO[] = [];
  dataSource = new MatTableDataSource<AutomobileDTO>();


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  showAddForm: boolean = false;
  showEditForm: boolean = false;
  showFotoForm: boolean = false;

  newCar: MergeAutomobile = { marca: '', modello: '', targa: '', prezzo: 0 };
  selectedCar: (AutomobileDTO & { foto?: string[] }) | null = null;
  fotoRequest: FotoRequest = { targa: '', path: '' };

  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = true;

  pageSizeOptions: number[] = [5, 10, 20];
  itemsPerPage: number = 5;
  currentPage: number = 0;
  totalItems: number = 0;

  constructor(
    private carService: CarService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void
  {
    if (!this.authService.isAdmin())
    {
      this.errorMessage = 'Accesso non autorizzato. Solo gli amministratori possono gestire le auto.';
      this.isLoading = false;
      this.router.navigate(['/login']);
      return;
    }

    this.fetchCars();
  }

  ngAfterViewInit()
  {
    this.dataSource.sort = this.sort;
  }

  fetchCars(): void
  {
    this.isLoading = true;
    this.carService.getAllCars().subscribe({
      next: (response: AutomobileDTO[] | MessageDTO) =>
      {
        if (Array.isArray(response))
        {
          this.allCars = response;
          this.dataSource.data = response;
          this.totalItems = response.length;
          this.currentPage = 0;
          if (this.paginator)
          {
            this.paginator.firstPage();
          }


          if (response.length === 0)
          {
            this.successMessage = 'Nessuna automobile trovata nel sistema.';
          }
          else
          {
            this.successMessage = `Trovate ${response.length} automobili nel sistema.`;
          }

          this.route.queryParams.subscribe(params =>
          {
            const targaToEdit = params['targa'];
            if (targaToEdit)
            {
              const carToEdit = this.allCars.find(car => car.targa === targaToEdit);
              if (carToEdit)
              {
                this.openEditForm(carToEdit);
                this.router.navigate([],
                  {
                  queryParams: { targa: null },
                  queryParamsHandling: 'merge'
                });
              }
              else
              {
                this.errorMessage = `Impossibile trovare l'auto con targa ${targaToEdit} per la modifica.`;
                this.router.navigate([],
                  {
                  queryParams: { targa: null },
                  queryParamsHandling: 'merge'
                });
              }
            }
          });
        }
        else if (response && 'message' in response)
        {
          this.errorMessage = response.message;
        }
        else
        {
          this.errorMessage = 'Errore sconosciuto durante il recupero delle auto.';
        }
        this.isLoading = false;
      },
      error: (err: HttpErrorResponse) =>
      {
        this.errorMessage = `Errore durante il recupero delle auto: ${err.status} - ${err.message || err.error?.message || 'Errore di rete'}`;
        this.isLoading = false;
      }
    });
  }

  openAddForm(): void
  {
    this.clearMessages();
    this.showAddForm = true;
    this.showEditForm = false;
    this.showFotoForm = false;
    this.newCar = { marca: '', modello: '', targa: '', prezzo: 0 };
  }

  openEditForm(car: AutomobileDTO): void
  {
    this.clearMessages();
    this.showEditForm = true;
    this.showAddForm = false;
    this.showFotoForm = false;
    this.selectedCar = { ...car };
  }

  openFotoForm(car: AutomobileDTO): void
  {
    this.clearMessages();
    this.showFotoForm = true;
    this.showAddForm = false;
    this.showEditForm = false;
    this.fotoRequest.targa = car.targa;
    this.fotoRequest.path = '';
    this.selectedCar = car;
  }

  closeForm(): void
  {
    this.clearMessages();
    this.showAddForm = false;
    this.showEditForm = false;
    this.showFotoForm = false;
    this.newCar = { marca: '', modello: '', targa: '', prezzo: 0 };
    this.selectedCar = null;
    this.fotoRequest = { targa: '', path: '' };
    this.router.navigate([], {
      queryParams: { targa: null },
      queryParamsHandling: 'merge'
    });
  }

  clearMessages(): void
  {
    this.successMessage = '';
    this.errorMessage = '';
  }

  onPageChange(event: any): void
  {
    this.currentPage = event.pageIndex;
    this.itemsPerPage = event.pageSize;
  }

  get paginatedCars(): AutomobileDTO[]
  {
    const startIndex = this.currentPage * this.itemsPerPage;
    let filteredAndSortedCars = this.dataSource.filteredData;

    if (this.sort && this.sort.active && this.sort.direction !== '')
    {
      filteredAndSortedCars = filteredAndSortedCars.sort((a, b) =>
      {
        const isAsc = this.sort.direction === 'asc';
        switch (this.sort.active)
        {
          case 'marca': return compare(a.marca, b.marca, isAsc);
          case 'modello': return compare(a.modello, b.modello, isAsc);
          case 'targa': return compare(a.targa, b.targa, isAsc);
          case 'prezzo': return compare(a.prezzo, b.prezzo, isAsc);
          default: return 0;
        }
      });
    }

    this.totalItems = filteredAndSortedCars.length;
    return filteredAndSortedCars.slice(startIndex, startIndex + this.itemsPerPage);
  }

  applyFilter(event: Event)
  {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator)
    {
      this.dataSource.paginator.firstPage();
    }
  }

  addCar(): void
  {
    this.clearMessages();
    const payload =
      {
      marca: this.newCar.marca,
      modello: this.newCar.modello,
      targa: this.newCar.targa,
      prezzo: Number(this.newCar.prezzo),
      paths: []
    };

    this.carService.addCar(payload).subscribe({
      next: (response: AutomobileDTO | MessageDTO) =>
      {
        if ('targa' in response)
        {
          this.successMessage = `Automobile ${response.marca} ${response.modello} aggiunta con successo!`;
          this.closeForm();
          this.fetchCars();
        }
        else if ('message' in response)
        {
          this.errorMessage = response.message;
        }
        else
        {
          this.errorMessage = 'Risposta inattesa dal server durante l\'aggiunta.';
        }
      },
      error: (err: HttpErrorResponse) =>
      {
        if (err.error)
        {
          this.errorMessage = err.error.message || `Errore durante l'aggiunta: ${err.status} - ${err.statusText}`;
        }
        else
        {
          this.errorMessage = `Errore di connessione: ${err.message}`;
        }
      }
    });
  }

  updateCar(): void
  {
    this.clearMessages();
    if (this.selectedCar)
    {
      const carToUpdate: MergeAutomobile =
        {
        id: this.selectedCar.id,
        marca: this.selectedCar.marca,
        modello: this.selectedCar.modello,
        targa: this.selectedCar.targa,
        prezzo: this.selectedCar.prezzo,
        paths: this.selectedCar.foto
      };

      this.carService.updateCar(carToUpdate).subscribe({
        next: (response: AutomobileDTO | MessageDTO) =>
        {
          if ('targa' in response)
          {
            this.successMessage = `Automobile ${response.marca} ${response.modello} modificata con successo!`;
            this.closeForm();
            this.fetchCars();
          }
          else if ('message' in response)
          {
            this.errorMessage = response.message;
          }
          else
          {
            this.errorMessage = 'Risposta inattesa dal server durante la modifica.';
          }
        },
        error: (err: HttpErrorResponse) =>
        {
          this.errorMessage = `Errore durante la modifica dell\'automobile: ${err.status} - ${err.error?.message || err.message || 'Errore sconosciuto'}`;
        }
      });
    }
  }

  addFoto(): void
  {
    this.clearMessages();
    if (this.fotoRequest.targa && this.fotoRequest.path)
    {
      this.carService.addFoto(this.fotoRequest).subscribe({
        next: () =>
        {
          this.successMessage = 'Foto aggiunta con successo!';
          this.fotoRequest.path = '';
          this.fetchCars();
          if (this.selectedCar && this.selectedCar.targa === this.fotoRequest.targa)
          {
            const updatedCar = this.allCars.find(c => c.targa === this.selectedCar?.targa);
            if (updatedCar)
            {
              this.selectedCar = { ...updatedCar };
            }
          }
        },
        error: (err: HttpErrorResponse) =>
        {
          this.errorMessage = `Errore durante l\'aggiunta della foto: ${err.status} - ${err.error?.message || err.message || 'Errore sconosciuto'}`;
        }
      });
    }
    else
    {
      this.errorMessage = 'Per favore, inserisci un percorso per la foto.';
    }
  }

  deleteFoto(targa: string, path: string): void
  {
    this.clearMessages();
    if (confirm(`Sei sicuro di voler eliminare la foto ${path} dall'automobile ${targa}?`))
    {
      const request: FotoRequest = { targa: targa, path: path };
      this.carService.deleteFoto(request).subscribe({
        next: () =>
        {
          this.successMessage = 'Foto eliminata con successo!';
          this.fetchCars();
          if (this.selectedCar && this.selectedCar.targa === targa)
          {
            const updatedCar = this.allCars.find(c => c.targa === targa);
            if (updatedCar)
            {
              this.selectedCar = { ...updatedCar };
            }
            else
            {
              this.selectedCar = null;
            }
          }
        },
        error: (err: HttpErrorResponse) =>
        {
          this.errorMessage = `Errore durante l\'eliminazione della foto: ${err.status} - ${err.error?.message || err.message || 'Errore sconosciuto'}`;
        }
      });
    }
  }

  deleteCar(targa: string): void
  {
    this.clearMessages();
    if (confirm(`Sei sicuro di voler eliminare l'automobile con targa ${targa}?`))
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
            }
          }
          else
          {
            this.successMessage = `Automobile ${targa} eliminata con successo (risposta vuota dal server).`;
          }
          this.fetchCars();
          this.closeForm();
        },
        error: (err: HttpErrorResponse) =>
        {
          this.errorMessage = `Errore durante l'eliminazione dell'automobile: ${err.status} - ${err.error?.message || err.message || 'Errore sconosciuto'}`;
        }
      });
    }
  }
}

function compare(a: number | string, b: number | string, isAsc: boolean)
{
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}
