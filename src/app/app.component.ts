import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';
import { ScrollTopComponent } from './layout/scroll-top.component';
import { WhatsappButtonComponent } from './layout/whatsapp-button.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ScrollTopComponent,
    WhatsappButtonComponent
  ],
  template: `
    <app-header />
    <main><router-outlet /></main>
    <app-footer />
    <app-scroll-top />
    <app-whatsapp-button />
  `
})
export class AppComponent {}
