import { Component, HostListener, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="top">
      <a routerLink="/" aria-label="StepZone Home" (click)="closeMenu()">
        <img class="lg" src="img/logo_light.png" alt="StepZone" width="600" height="365">
      </a>

      <button
        type="button"
        class="menu-toggle"
        [class.open]="menuOpen()"
        [attr.aria-expanded]="menuOpen()"
        aria-controls="primary-nav-menu"
        aria-label="Toggle navigation menu"
        (click)="toggleMenu()">
        <span class="menu-toggle-bars" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>

      <div id="primary-nav-menu" class="header-menu" [class.open]="menuOpen()">
        <nav class="nav" aria-label="Primary navigation">
          <a routerLink="/" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: true }" (click)="closeMenu()">Home</a>
          <a routerLink="/about" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }" (click)="closeMenu()">About</a>
          <a routerLink="/brands" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }" (click)="closeMenu()">Brands</a>
          <a routerLink="/collections" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }" (click)="closeMenu()">Collections</a>
          <a routerLink="/showroom" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }" (click)="closeMenu()">Showroom &amp; Franchise</a>
          <a routerLink="/contact" routerLinkActive="on" [routerLinkActiveOptions]="{ exact: false }" (click)="closeMenu()">Contact</a>
        </nav>
        <a
          routerLink="/contact"
          [queryParams]="{ topic: 'Franchise' }"
          class="btn header-cta"
          (click)="closeMenu()">
          Trade Enquiry
        </a>
      </div>
    </header>

    @if (menuOpen()) {
      <div class="menu-backdrop" (click)="closeMenu()" aria-hidden="true"></div>
    }
  `
})
export class HeaderComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private navSub?: Subscription;

  menuOpen = signal(false);

  ngOnInit(): void {
    this.navSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.closeMenu());
  }

  ngOnDestroy(): void {
    this.navSub?.unsubscribe();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 980 && this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }
}
