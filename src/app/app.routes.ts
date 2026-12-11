import { Routes } from '@angular/router';
import { NotFound } from './core/components/not-found/not-found';
import { WeekPlanner } from './features/planner/components/week-planner/week-planner';
import { RecipePage } from './features/recipes/components/recipe-page/recipe-page';
import { ShoppingList } from './features/shopping/components/shopping-list/shopping-list';
import { StatsPage } from './features/stats/components/stats-page/stats-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'recepty' },
  { path: 'recepty', component: RecipePage, title: 'MealMap – Recepty' },
  { path: 'jedalnicek', component: WeekPlanner, title: 'MealMap – Jedálniček' },
  { path: 'nakup', component: ShoppingList, title: 'MealMap – Nákupný zoznam' },
  { path: 'statistiky', component: StatsPage, title: 'MealMap – Štatistiky' },
  { path: '**', component: NotFound },
];
