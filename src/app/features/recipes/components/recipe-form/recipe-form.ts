import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Recipe } from '../../models/recipe';

const emptyRecipe = (): Recipe => ({
  name: '',
  description: '',
  servings: 2,
  caloriesPerServing: 500,
  durationMinutes: 30,
  ingredients: [{ name: '', amount: 1, unit: 'g' }],
});

@Component({
  imports: [FormsModule],
  selector: 'app-recipe-form',
  styleUrl: './recipe-form.css',
  templateUrl: './recipe-form.html',
})
export class RecipeForm {
  save = output<Recipe>();
  cancel = output<void>();

  draft: Recipe = emptyRecipe();

  addIngredient(): void {
    this.draft.ingredients.push({ name: '', amount: 1, unit: 'g' });
  }

  removeIngredient(i: number): void {
    this.draft.ingredients.splice(i, 1);
  }

  submit(): void {
    if (!this.draft.name.trim()) return;
    this.save.emit({
      ...this.draft,
      servings: Math.max(1, Number(this.draft.servings) || 1),
      ingredients: this.draft.ingredients.filter((i) => i.name.trim()),
    });
    this.draft = emptyRecipe();
  }
}
