import { Routes } from '@angular/router';
import { Home } from './pages/public/home/home';
import { Login } from './pages/public/login/login';
import { About } from './pages/public/about/about';
import { Dashboard } from './pages/private/dashboard/dashboard';
import { Gallery } from './pages/private/gallery/gallery';
import { Crud } from './pages/private/crud/crud';
import { Profile } from './pages/private/profile/profile';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  { path: 'about', component: About },
  { path: 'dashboard', component: Dashboard },
  { path: 'gallery', component: Gallery },
  { path: 'crud', component: Crud },
  { path: 'profile', component: Profile }
];
