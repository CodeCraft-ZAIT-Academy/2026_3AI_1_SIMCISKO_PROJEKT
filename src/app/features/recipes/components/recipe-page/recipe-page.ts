import { Component, computed, inject, signal } from '@angular/core';
import { Recipe } from '../../models/recipe';
import { RecipeService } from '../../services/recipe.service';
import { RecipeForm } from '../recipe-form/recipe-form';
import { RecipeList } from '../recipe-list/recipe-list';

@Component({
  imports: [RecipeList, RecipeForm],
  selector: 'app-recipe-page',
  styleUrl: './recipe-page.css',
  templateUrl: './recipe-page.html',
})
export class RecipePage {
  service = inject(RecipeService);

  search = signal('');
  showForm = signal(false);

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return this.service.recipes();
    return this.service
      .recipes()
      .filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.name.toLowerCase().includes(q)),
      );
  });

  onSearch(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  onSave(recipe: Recipe): void {
    this.service.add(recipe);
    this.showForm.set(false);
  }

  onRemove(id: number): void {
    if (confirm('Naozaj zmazať tento recept?')) this.service.remove(id);
  }
}
