import { Routes } from '@angular/router';
import { ItemList } from './components/items/item-list/item-list';
import { ItemNew } from './components/items/item-new/item-new';
import { Login } from './components/login/login';

export const routes: Routes = [
  { path: "", component: ItemList },
  { path: "edit", component: ItemNew },
  { path: "auth", component: Login }
];
