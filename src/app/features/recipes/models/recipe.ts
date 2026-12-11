import { Ingredient } from './ingredient';

export interface Recipe {
  id?: number;
  name: string;
  description: string;
  /** Pre koľko porcií sú uvedené suroviny */
  servings: number;
  caloriesPerServing: number;
  durationMinutes: number;
  ingredients: Ingredient[];
}
