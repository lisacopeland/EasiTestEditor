import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LayoutComponent } from './layout/layout.component';
import { EasiTestComponent } from './easi-test/easi-test.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'tests/:code',
        component: EasiTestComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
