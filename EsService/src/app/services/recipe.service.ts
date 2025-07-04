import { Injectable } from '@angular/core';
import { Recipe } from '../models/recipe';
import {Subject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class RecipeService
{
  private _recipes: Recipe[] = [
    { id: 1, title: 'Spaghetti Carbonara', ingredients: ['Spaghetti', 'Uova', 'Guanciale', 'Pecorino Romano', 'Pepe'] },
    { id: 2, title: 'Pizza Margherita', ingredients: ['Farina', 'Acqua', 'Lievito', 'Pomodoro', 'Mozzarella'] },
    { id: 3, title: 'Pasta Carbonara', ingredients: ['Pasta', 'Uova', 'Guanciale', 'Pecorino Romano', 'Pepe'] },
  ];

  private _nextId = 4;

  recipesChanged = new Subject<void>();

  constructor() { }

  getRecipes(): Recipe[]
  {
    return this._recipes.slice();
  }

  getRecipeById(id: number): Recipe | undefined
  {
    return this._recipes.find(r => r.id === id);
  }

  addRecipe(newRecipe: Omit<Recipe, 'id'>): void
  {
    const recipeToAdd: Recipe = {
      ...newRecipe,
      id: this._nextId++
    };
    this._recipes.push(recipeToAdd);
    this.recipesChanged.next();
  }

  deleteRecipe(id: number): void
  {
    const initialLength = this._recipes.length;
    this._recipes = this._recipes.filter(r => r.id !== id);
    if (this._recipes.length < initialLength)
    {
      this.recipesChanged.next();
    }
  }

  updateRecipe(updatedRecipe: Recipe): void
  {
    const index = this._recipes.findIndex(r => r.id === updatedRecipe.id);
    if (index !== -1)
    {
      this._recipes[index] = updatedRecipe;
      this.recipesChanged.next();
    }
    else
    {
      console.warn(`Ricetta con ID ${updatedRecipe.id} non trovata per l'aggiornamento.`);
    }
  }
}
