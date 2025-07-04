import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService } from '../../services/data.service';
import { Book } from '../../models/book';
import { Author } from '../../models/author';
import { Observable, Subject, combineLatest } from 'rxjs';
import { takeUntil, startWith, map, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit, OnDestroy
{
  books$!: Observable<Book[]>;
  filteredBooks$!: Observable<Book[]>;
  authors$!: Observable<Author[]>;
  private destroy$ = new Subject<void>();

  filterAuthorControl = new FormControl('');
  selectedBook: Book | null = null;

  constructor(private dataService: DataService) { }

  ngOnInit(): void
  {
    this.books$ = this.dataService.getBooks().pipe(takeUntil(this.destroy$));
    this.authors$ = this.dataService.getAuthors().pipe(takeUntil(this.destroy$));

    this.filteredBooks$ = combineLatest([
      this.books$,
      this.filterAuthorControl.valueChanges.pipe(
        startWith(''),
        debounceTime(300),
        distinctUntilChanged(),
        map(value => value ? value.toLowerCase() : '')
      )
    ]).pipe(
      map(([books, filterValue]) =>
      {
        if (!filterValue)
        {
          return books;
        }
        return books.filter(book =>
          book.autore.nome.toLowerCase().includes(filterValue) ||
          book.autore.cognome.toLowerCase().includes(filterValue)
        );
      })
    );
  }

  showDetails(book: Book): void
  {
    this.selectedBook = book;
  }

  hideDetails(): void
  {
    this.selectedBook = null;
  }

  clearFilter(): void
  {
    this.filterAuthorControl.setValue('');
  }

  ngOnDestroy(): void
  {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
