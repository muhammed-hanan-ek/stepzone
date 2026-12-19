import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { BrandsComponent } from './pages/brands/brands.component';
import { CollectionsComponent } from './pages/collections/collections.component';
import { ShowroomComponent } from './pages/showroom/showroom.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'StepZone – Every Step Defines You' },
  { path: 'about', component: AboutComponent, title: 'About Us – StepZone' },
  { path: 'brands', component: BrandsComponent, title: 'Our Brands – StepZone' },
  { path: 'collections', component: CollectionsComponent, title: 'Collections – StepZone' },
  { path: 'showroom', component: ShowroomComponent, title: 'Showroom & Franchise – StepZone' },
  { path: 'contact', component: ContactComponent, title: 'Contact – StepZone' },
  { path: '**', redirectTo: '' }
];
