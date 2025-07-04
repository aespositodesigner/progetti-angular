import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Author } from '../models/author';
import { Book } from '../models/book';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DataService
{
  private authorsSubject = new BehaviorSubject<Author[]>([]);
  private booksSubject = new BehaviorSubject<Book[]>([]);

  private nextAuthorId = 1;
  private nextBookId = 1;

  constructor()
  {
    this.addAuthor({nome: 'Italo', cognome: 'Calvino', dataNascita: '1923-10-15' });
    this.addAuthor({nome: 'Umberto', cognome: 'Eco', dataNascita: '1932-01-05' });

    const calvino = this.authorsSubject.value.find(a => a.nome === 'Italo');
    const eco = this.authorsSubject.value.find(a => a.nome === 'Umberto');

    if (calvino)
    {
      this.addBook({titolo: 'Il Barone Rampante', casaEditrice: 'Mondadori', autore: calvino, prezzo: 12.50, trama: 'La storia di Cosimo Piovasco di Rondò...' });
    }
    if (eco)
    {
      this.addBook({titolo: 'Il Nome della Rosa', casaEditrice: 'Giunti', autore: eco, prezzo: 15.00, trama: 'Un mistero medievale...' });
    }
  }

  getAuthors(): Observable<Author[]>
  {
    return this.authorsSubject.asObservable();
  }

  addAuthor(author: Omit<Author, 'id'>): void
  {
    const currentAuthors = this.authorsSubject.value;
    const newAuthor: Author = { ...author, id: this.nextAuthorId++ };
    this.authorsSubject.next([...currentAuthors, newAuthor]);
  }

  getAuthorById(id: number): Observable<Author | undefined>
  {
    return this.authorsSubject.pipe(
      map(authors => authors.find(author => author.id === id))
    );
  }

  getBooks(): Observable<Book[]>
  {
    return this.booksSubject.asObservable();
  }

  addBook(book: Omit<Book, 'id'>): void
  {
    const currentBooks = this.booksSubject.value;
    const newBook: Book = { ...book, id: this.nextBookId++ };
    this.booksSubject.next([...currentBooks, newBook]);
  }

  getBooksByAuthor(authorId: number): Observable<Book[]>
  {
    return this.booksSubject.pipe(
      map(books => books.filter(book => book.autore.id === authorId))
    );
  }
}
