import { DecimalPipe } from '@angular/common';
import { Component, computed, input, output, signal } from '@angular/core';
import { Recipe } from '../../models/recipe';

@Component({
  imports: [DecimalPipe],
  selector: 'app-recipe-card',
  styleUrl: './recipe-card.css',
  templateUrl: './recipe-card.html',
})
export class RecipeCard {
  recipe = input.required<Recipe>();
  remove = output<number>();

  /** Porcie zvolené na karte; null = pôvodný počet z receptu */
  private chosen = signal<number | null>(null);
  servings = computed(() => this.chosen() ?? this.recipe().servings);
  factor = computed(() => this.servings() / this.recipe().servings);

  change(delta: number): void {
    this.chosen.set(Math.max(1, this.servings() + delta));
  }
}
