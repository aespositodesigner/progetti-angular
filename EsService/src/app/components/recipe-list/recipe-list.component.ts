import { Component, OnInit, OnDestroy } from '@angular/core';
import { RecipeService } from '../../services/recipe.service';
import { Subscription } from 'rxjs';
import { Recipe } from '../../models/recipe';
import { MatDialog } from '@angular/material/dialog';
import { EditRecipeDialogComponent } from '../edit-recipe-dialog/edit-recipe-dialog.component';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent implements OnInit, OnDestroy
{
  recipes: Recipe[] = [];
  private recipesChangedSubscription: Subscription | undefined;
  public isDialogOpen: boolean = false;

  constructor(private recipeService: RecipeService, private dialog: MatDialog) { }

  ngOnInit()
  {
    this.recipes = this.recipeService.getRecipes();
    this.recipesChangedSubscription = this.recipeService.recipesChanged.subscribe(() =>
    {
      this.recipes = this.recipeService.getRecipes();
    });
  }

  ngOnDestroy(): void
  {
    this.recipesChangedSubscription?.unsubscribe();
  }

  onDeleteRecipe(id: number): void
  {
    if (confirm('Sei sicuro di voler cancellare questa ricetta?'))
    {
      this.recipeService.deleteRecipe(id);
      alert('Ricetta cancellata!');
    }
  }

  openEditDialog(recipeId: number): void
  {
    if (this.isDialogOpen)
    {
      return;
    }

    const recipeToEdit = this.recipeService.getRecipeById(recipeId);

    if (recipeToEdit)
    {
      this.isDialogOpen = true;
      const dialogRef = this.dialog.open(EditRecipeDialogComponent,
        {
        width: '35vw',
        data: { recipe: { ...recipeToEdit } },
        disableClose: true,
        panelClass: 'custom-dialog-container'
      });

      dialogRef.afterClosed().subscribe(result =>
      {
        this.isDialogOpen = false;
        if (result)
        {
          this.recipeService.updateRecipe(result);
          alert('Ricetta modificata con successo!');
        }
      });
    }
    else
    {
      alert('Ricetta non trovata per la modifica!');
    }
  }
}
