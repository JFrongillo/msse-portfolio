import { Routes } from '@angular/router';
import { MainPage } from './pages/main-page/main-page';
import { Courses } from './pages/courses/courses';
import { AdrDetail } from './pages/adr-detail/adr-detail';

export const routes: Routes = [
  { path: '', component: MainPage },
  { path: 'courses', component: Courses },
  { path: 'courses/:courseId/:adrId', component: AdrDetail },
  { path: '**', redirectTo: '' },
];
