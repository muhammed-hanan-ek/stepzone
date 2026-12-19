import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="top">
      <a routerLink="/" aria-label="StepZone Home">
        <img class="lg" src="img/logo_light.png" alt="StepZone">
      </a>
      <nav class="nav" aria-label="Primary navigation">
        <a routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: true }">Home</a>
        <a routerLink="/about" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }">About</a>
        <a routerLink="/brands" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }">Brands</a>
        <a routerLink="/collections" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }">Collections</a>
        <a routerLink="/showroom" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }">Showroom &amp; Franchise</a>
        <a routerLink="/contact" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }">Contact</a>
      </nav>
      <a routerLink="/contact" [queryParams]="{ topic: 'Franchise' }" class="btn">Trade Enquiry</a>
    </header>
  `
})
export class HeaderComponent {}
