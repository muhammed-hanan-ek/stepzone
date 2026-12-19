import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { HeaderComponent } from './layout/header.component';
import { FooterComponent } from './layout/footer.component';
import { ScrollTopComponent } from './layout/scroll-top.component';
import { WhatsappButtonComponent } from './layout/whatsapp-button.component';
import { PageLoaderComponent } from './layout/page-loader.component';
import { SeoConfig, SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    ScrollTopComponent,
    WhatsappButtonComponent,
    PageLoaderComponent
  ],
  template: `
    <app-page-loader />
    <app-header />
    <main><router-outlet /></main>
    <app-footer />
    <app-scroll-top />
    <app-whatsapp-button />
  `
})
export class AppComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private seo = inject(SeoService);
  private navSub?: Subscription;

  ngOnInit(): void {
    this.syncSeo();
    this.navSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.syncSeo());
  }

  ngOnDestroy(): void {
    this.navSub?.unsubscribe();
  }

  private syncSeo(): void {
    let active: ActivatedRoute | null = this.route;
    while (active?.firstChild) {
      active = active.firstChild;
    }
    const seo = active?.snapshot.data['seo'] as SeoConfig | undefined;
    if (seo) {
      this.seo.update(seo);
    }
  }
}
