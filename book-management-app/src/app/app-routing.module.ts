import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddAuthorComponent } from './components/add-author/add-author.component';
import { AddBookComponent } from './components/add-book/add-book.component';
import { BookListComponent } from './components/book-list/book-list.component';

const routes: Routes = [
  { path: '', redirectTo: '/libri', pathMatch: 'full' },
  { path: 'libri', component: BookListComponent },
  { path: 'aggiungi-autore', component: AddAuthorComponent },
  { path: 'aggiungi-libro', component: AddBookComponent },
  { path: '**', redirectTo: '/libri' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
