import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Router } from '@angular/router';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { NoleggioDTO, MessageDTO, DateControllerRequest } from '../../models/automobile.interface';
import { RentalService } from '../../services/rental.service';
import { AuthService } from '../../services/auth.service';
import { MatDialog } from '@angular/material/dialog';
import {ConfirmationDialogComponent} from "../confirmation-dialog/confirmation-dialog.component";

@Component({
  selector: 'app-admin-rentals-management',
  templateUrl: './admin-rentals-management.component.html',
  styleUrls: ['./admin-rentals-management.component.css']
})
export class AdminRentalsManagementComponent implements OnInit, AfterViewInit
{
  displayedColumns: string[] = [
    'idNoleggio',
    'automobile',
    'targa',
    'utente',
    'dataInizio',
    'dataFine',
    'prezzo',
    'actions'
  ];
  allRentals: NoleggioDTO[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  startDate: Date | null = null;
  endDate: Date | null = null;

  successMessage: string = '';
  errorMessage: string = '';
  isLoading: boolean = true;

  pageSizeOptions: number[] = [5, 10, 20];
  itemsPerPage: number = 5;
  currentPage: number = 0;
  totalItems: number = 0;
  private dataSource: any;

  constructor(
    private rentalService: RentalService,
    private authService: AuthService,
    private router: Router,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void
  {
    if (!this.authService.isAdmin())
    {
      this.errorMessage = 'Accesso non autorizzato. Solo gli amministratori possono gestire i noleggi.';
      this.isLoading = false;
      this.router.navigate(['/login']);
      return;
    }
    this.isLoading = false;
  }

  ngAfterViewInit()
  {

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

  checkAndFetchRentals(): void
  {
    this.clearMessages();
    this.allRentals = [];
    this.isLoading = true;

    if (this.startDate && this.endDate)
    {
      if (this.startDate.getTime() > this.endDate.getTime())
      {
        this.errorMessage = 'La data di inizio non può essere successiva alla data di fine.';
        this.isLoading = false;
        return;
      }

      const request: DateControllerRequest =
        {
          dataInizio: this.formatDate(this.startDate),
          dataFine: this.formatDate(this.endDate)
        };

      this.rentalService.getRentalsByDateRange(request).subscribe({
        next: (response) =>
        {
          if (Array.isArray(response))
          {
            this.allRentals = response;
            this.totalItems = response.length;
            this.currentPage = 0;
            if (this.paginator)
            {
              this.paginator.firstPage();
            }


            if (response.length === 0)
            {
              this.successMessage = 'Nessun noleggio trovato per il periodo selezionato.';
            }
            else
            {
              this.successMessage = `Trovati ${response.length} noleggi per il periodo selezionato.`;
            }
          }
          else
          {
            this.errorMessage = (response as MessageDTO).message || 'Errore durante il recupero dei noleggi.';
          }
          this.isLoading = false;
        },
        error: (err) =>
        {
          this.errorMessage = 'Errore di rete o server durante il recupero dei noleggi.';
          console.error('Errore nel fetch dei noleggi:', err);
          this.isLoading = false;
        }
      });
    }
    else
    {
      this.errorMessage = 'Seleziona sia la data di inizio che la data di fine per filtrare i noleggi.';
      this.isLoading = false;
    }
  }

  onPageChange(event: any): void
  {
    this.currentPage = event.pageIndex;
    this.itemsPerPage = event.pageSize;
  }

  get paginatedRentals(): NoleggioDTO[]
  {
    const startIndex = this.currentPage * this.itemsPerPage;
    const filteredData = this.allRentals.filter(rental =>
    {
      const filterValue = (document.getElementById('rentalFilterInput') as HTMLInputElement)?.value || '';
      const searchStr = (rental.idNoleggio + ' ' + rental.automobileDTO.marca + ' ' + rental.automobileDTO.modello + ' ' + rental.automobileDTO.targa + ' ' + rental.utente.username).toLowerCase();
      return searchStr.includes(filterValue.toLowerCase());
    });

    this.totalItems = filteredData.length;
    return filteredData.slice(startIndex, startIndex + this.itemsPerPage);
  }

  deleteRental(idNoleggio: number): void
  {
    this.clearMessages();
    const dialogRef = this.dialog.open(ConfirmationDialogComponent,
    {
      width: '350px',
      data: {
        title: 'Conferma Eliminazione Noleggio',
        message: `Sei sicuro di voler eliminare il noleggio con ID ${idNoleggio}?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result)
      {
        this.rentalService.deleteRental(idNoleggio).subscribe({
          next: (response: string) =>
          {
            this.successMessage = response || 'Noleggio eliminato con successo!';
            this.checkAndFetchRentals();
          },
          error: (err: any) =>
          {
            this.errorMessage = err.message || 'Errore durante l\'eliminazione del noleggio.';
            console.error('Errore deleteRental:', err);
          }
        });
      }
      else
      {
        this.successMessage = 'Eliminazione annullata.';
      }
    });
  }

  applyFilter(event: Event)
  {
    this.currentPage = 0;
    if (this.paginator)
    {
      this.paginator.firstPage();
    }
  }

  private formatDate(date: Date): string
  {
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }

  clearMessages(): void
  {
    this.successMessage = '';
    this.errorMessage = '';
  }
}
