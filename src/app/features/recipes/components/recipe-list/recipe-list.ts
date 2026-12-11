import { Component, input, output } from '@angular/core';
import { Recipe } from '../../models/recipe';
import { RecipeCard } from '../recipe-card/recipe-card';

@Component({
  imports: [RecipeCard],
  selector: 'app-recipe-list',
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {
  recipes = input.required<Recipe[]>();
  remove = output<number>();
}
