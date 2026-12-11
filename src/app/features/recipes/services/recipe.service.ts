import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Recipe } from '../models/recipe';

@Injectable({ providedIn: 'root' })
export class RecipeService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/recipes';

  readonly recipes = signal<Recipe[]>([]);
  readonly error = signal('');

  constructor() {
    this.load();
  }

  load(): void {
    this.http.get<Recipe[]>(this.url).subscribe({
      next: (list) => {
        this.recipes.set(list);
        this.error.set('');
      },
      error: () => this.error.set('Server neodpovedá. Spusti ho príkazom: npm run api'),
    });
  }

  add(recipe: Recipe): void {
    this.http.post<Recipe>(this.url, recipe).subscribe((saved) => {
      this.recipes.update((list) => [...list, saved]);
    });
  }

  remove(id: number): void {
    this.http.delete(`${this.url}/${id}`).subscribe(() => {
      this.recipes.update((list) => list.filter((r) => r.id !== id));
    });
  }
}
