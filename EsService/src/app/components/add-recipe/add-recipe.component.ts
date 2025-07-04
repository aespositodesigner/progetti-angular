import { Component } from '@angular/core';
import {RecipeService} from "../../services/recipe.service";
import {Recipe} from "../../models/recipe";

@Component({
  selector: 'app-add-recipe',
  templateUrl: './add-recipe.component.html',
  styleUrls: ['./add-recipe.component.css']
})
export class AddRecipeComponent
{
  newRecipeTitle: string = '';
  newRecipeIngredients: string = '';

  constructor(private recipeService: RecipeService) {}

  addRecipe()
  {
    if (this.newRecipeTitle.trim() === '' || this.newRecipeIngredients.trim() === '')
    {
      alert('Per favore, inserisci sia il titolo che gli ingredienti');
      return;
    }

    const ingredientsArray = this.newRecipeIngredients.split(',').map(i => i.trim()).filter(i=> i !== '');

    const newRecipe: Omit<Recipe, 'id'> =
      {
      title: this.newRecipeTitle,
      ingredients: ingredientsArray
    };

    this.recipeService.addRecipe(newRecipe);

    this.newRecipeTitle = '';
    this.newRecipeIngredients = '';
    alert('Ricetta aggiunta con successo');
  }
}
