import { Routes } from '@angular/router';
import { WebinarsComponent } from './webinars/webinars.component';

export const routes: Routes = [
  { path: '', component: WebinarsComponent},
  { path: '**', component: WebinarsComponent }
];
