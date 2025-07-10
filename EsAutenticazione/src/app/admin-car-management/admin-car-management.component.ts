import { Component, OnInit, ViewChild, OnDestroy, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ActivatedRoute, Router } from '@angular/router';
import { AutomobileDTO, MessageDTO, NoleggioDTO } from "../models/automobile.interface";
import { FotoRequest, MergeAutomobile } from "../models/car-management";
import { CarService } from "../services/car.service";
import { AuthService } from "../services/auth.service";
import { HttpErrorResponse } from "@angular/common/http";
import { Subject, forkJoin } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from "../components/confirmation-dialog/confirmation-dialog.component";
import { RentalService } from "../services/rental.service";

@Component({
  selector: 'app-admin-car-management',
  templateUrl: './admin-car-management.component.html',
  styleUrls: ['./admin-car-management.component.css']
})
export class AdminCarManagementComponent implements OnInit, AfterViewInit, OnDestroy
{
  displayedColumns: string[] = ['marca', 'modello', 'targa', 'prezzo', 'actions'];
  allCars: AutomobileDTO[] = [];
  dataSource = new MatTableDataSource<AutomobileDTO>();

  allRentals: NoleggioDTO[] = [];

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

  private destroy$: Subject<void> = new Subject<void>();

  public dialog: MatDialog;

  constructor(
    private carService: CarService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private rentalService: RentalService,
    dialog: MatDialog
  ) {
    this.dialog = dialog;
  }

  ngOnInit(): void
  {
    if (!this.authService.isAdmin())
    {
      this.errorMessage = 'Accesso non autorizzato. Solo gli amministratori possono gestire le auto.';
      this.isLoading = false;
      this.router.navigate(['/login']);
      return;
    }

    this.fetchCarsAndRentals();
  }

  ngAfterViewInit()
  {
    this.dataSource.sort = this.sort;
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  fetchCarsAndRentals(): void {
    this.isLoading = true;
    this.clearMessages();

    forkJoin({
      cars: this.carService.getAllCars(),
      rentals: this.rentalService.getAllRentalsAdmin()
    }).pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ({ cars, rentals }) =>
        {
          if (Array.isArray(cars))
          {
            this.allCars = cars;
            this.dataSource.data = cars;
            this.totalItems = cars.length;
            this.currentPage = 0;
            if (this.paginator)
            {
              this.paginator.firstPage();
            }

            if (cars.length === 0)
            {
              this.successMessage = 'Nessuna automobile trovata nel sistema.';
            }
            else
            {
              this.successMessage = `Trovate ${cars.length} automobili nel sistema.`;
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

          this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe(params =>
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

          this.isLoading = false;
        },
        error: (err: HttpErrorResponse) => {
          this.errorMessage = `Errore durante il recupero dei dati: ${err.status} - ${err.message || err.error?.message || 'Errore di rete'}`;
          this.isLoading = false;
          console.error('Errore fetchCarsAndRentals:', err);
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

    this.carService.addCar(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: AutomobileDTO | MessageDTO) =>
        {
          if ('targa' in response)
          {
            this.successMessage = `Automobile ${response.marca} ${response.modello} aggiunta con successo!`;
            this.closeForm();
            this.fetchCarsAndRentals();
          }
          else if (response && 'message' in response)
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
          this.errorMessage = err.message;
          console.error('Errore durante l\'aggiunta dell\'automobile:', err);
        }
      });
  }

  updateCar(): void
  {
    this.clearMessages();
    if (this.selectedCar)
    {
      if (this.hasAssociatedRentals(this.selectedCar.targa))
      {
        this.errorMessage = 'Impossibile modificare: l\'auto ha noleggi associati.';
        return;
      }

      const carToUpdate: MergeAutomobile =
        {
          id: this.selectedCar.id,
          marca: this.selectedCar.marca,
          modello: this.selectedCar.modello,
          targa: this.selectedCar.targa,
          prezzo: this.selectedCar.prezzo,
          paths: this.selectedCar.foto
        };

      this.carService.updateCar(carToUpdate)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response: AutomobileDTO | MessageDTO) =>
          {
            if ('targa' in response)
            {
              this.successMessage = `Automobile ${response.marca} ${response.modello} modificata con successo!`;
              this.closeForm();
              this.fetchCarsAndRentals();
            }
            else if (response && 'message' in response)
            {
              this.errorMessage = response.message;
            }
            else
            {
              this.errorMessage = 'Risposta inattesa dal server durante la modifica.';
            }
          },
          error: (err: any) =>
          {
            this.errorMessage = `Errore di comunicazione: ${err.message || 'Verifica la connessione o il server.'}`;
            console.error('Errore durante la modifica dell\'automobile:', err);
          }
        });
    }
  }

  addFoto(): void
  {
    this.clearMessages();
    if (this.fotoRequest.targa && this.fotoRequest.path)
    {
      this.carService.addFoto(this.fotoRequest)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () =>
          {
            this.successMessage = 'Foto aggiunta con successo!';
            this.fotoRequest.path = '';
            this.fetchCarsAndRentals();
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
            this.errorMessage = err.message;
            console.error('Errore durante l\'aggiunta della foto:', err);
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
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '350px',
      data: {
        title: 'Conferma Eliminazione Foto',
        message: `Sei sicuro di voler eliminare la foto ${path} dall'automobile ${targa}?`
      }
    });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(result => {
      if (result) {
        const fotoRequestToDelete: FotoRequest = { targa: targa, path: path };
        this.carService.deleteFoto(fotoRequestToDelete)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () =>
            {
              this.successMessage = 'Foto eliminata con successo!';
              this.fetchCarsAndRentals();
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
              this.errorMessage = err.message;
              console.error('Errore durante l\'eliminazione della foto:', err);
            }
          });
      }
    });
  }

  deleteCar(targa: string): void
  {
    this.clearMessages();

    if (this.hasAssociatedRentals(targa)) {
      this.errorMessage = 'Impossibile eliminare: l\'auto ha noleggi associati.';
      return;
    }

    const dialogRef = this.dialog.open(ConfirmationDialogComponent,
      {
        width: '350px',
        data: {
          title: 'Conferma Eliminazione Auto',
          message: `Sei sicuro di voler eliminare l'automobile con targa ${targa}?`
        }
      });

    dialogRef.afterClosed().pipe(takeUntil(this.destroy$)).subscribe(result =>
    {
      if (result) {
        this.isLoading = true;
        this.carService.deleteCar(targa)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response: any) =>
            {
              this.successMessage = response || `Automobile ${targa} eliminata con successo.`;
              this.fetchCarsAndRentals();
              this.closeForm();
              this.isLoading = false;
            },
            error: (err: Error) =>
            {
              this.isLoading = false;
              this.errorMessage = err.message;
              console.error('Errore durante l\'eliminazione dell\'automobile:', err);
            }
          });
      }
    });
  }

  hasAssociatedRentals(targa: string): boolean
  {
    return this.allRentals.some(rental => rental.automobileDTO.targa === targa);
  }
}

function compare(a: number | string, b: number | string, isAsc: boolean)
{
  return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}
