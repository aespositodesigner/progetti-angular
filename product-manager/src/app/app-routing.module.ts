import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ProductListComponent} from "./product-list/product-list.component";
import {ProductCreateComponent} from "./product-create/product-create.component";
import {ProductEditComponent} from "./product-edit/product-edit.component";
import {ProductResolver} from './resolvers/product'

const routes: Routes = [
  { path: '', redirectTo: 'prodotto/lista', pathMatch: 'full' },
  {
    path: 'prodotto',
    children: [
      { path: 'lista', component: ProductListComponent },
      { path: 'crea', component: ProductCreateComponent },
      {
        path: 'modifica/:id',
        component: ProductEditComponent,
        resolve: { product: ProductResolver }
      },
      { path: '**', redirectTo: 'lista' }
    ]
  },
  { path: '**', redirectTo: 'prodotto/lista' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
