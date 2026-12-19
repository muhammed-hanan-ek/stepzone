import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  template: `
    <a
      class="whatsapp-btn"
      [href]="whatsappUrl()"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with StepZone on WhatsApp"
      title="Chat on WhatsApp">
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.51L3 29l6.67-1.75A12.94 12.94 0 0 0 16.04 29c7.18 0 13-5.82 13-13S23.22 3 16.04 3Zm0 23.62c-1.95 0-3.87-.52-5.54-1.52l-.4-.24-3.96 1.04 1.06-3.86-.26-.41A10.57 10.57 0 0 1 5.42 16c0-5.86 4.76-10.62 10.62-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.62-10.62 10.62Zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.83 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.63-.53-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.67.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
    </a>
  `
})
export class WhatsappButtonComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private sub?: Subscription;

  private readonly phoneNumber = '919935400404';
  private currentPath = signal<string>('/');

  whatsappUrl = computed(() => {
    const path = this.currentPath().split('?')[0];
    let message =
      'Hello StepZone team, I would like to enquire about StepZone stores, brands, and franchise opportunities.';

    if (path.startsWith('/showroom')) {
      message =
        'Hello StepZone team, I would like to enquire about opening a StepZone franchise store.';
    } else if (path.startsWith('/brands')) {
      message =
        'Hello StepZone team, I would like to enquire about the footwear brands available at StepZone.';
    } else if (path.startsWith('/collections')) {
      message =
        'Hello StepZone team, I would like to enquire about StepZone footwear, bags, travel, and accessories collections.';
    }

    return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(message)}`;
  });

  ngOnInit(): void {
    this.currentPath.set(this.router.url);
    this.sub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.currentPath.set(event.urlAfterRedirects);
      });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
