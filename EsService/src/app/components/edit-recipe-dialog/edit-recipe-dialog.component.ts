import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Recipe } from '../../models/recipe';

@Component({
  selector: 'app-edit-recipe-dialog',
  templateUrl: './edit-recipe-dialog.component.html',
  styleUrls: ['./edit-recipe-dialog.component.css']
})
export class EditRecipeDialogComponent implements OnInit
{
  ingredientsString: string = '';

  constructor(
    public dialogRef: MatDialogRef<EditRecipeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { recipe: Recipe }
  ) { }

  ngOnInit(): void
  {
    if (this.data.recipe && this.data.recipe.ingredients)
    {
      this.ingredientsString = this.data.recipe.ingredients.join(', ');
    }
  }

  onCancel(): void
  {
    this.dialogRef.close();
  }

  onSave(): void
  {
    this.data.recipe.ingredients = this.ingredientsString.split(',').map(item => item.trim()).filter(item => item !== '');

    this.dialogRef.close(this.data.recipe);
  }
}
