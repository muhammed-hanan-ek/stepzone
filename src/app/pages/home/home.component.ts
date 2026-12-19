import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  ViewChild,
  computed,
  inject,
  signal
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { BRANDS, COLLECTIONS, buildResponsiveSrcset } from '../../data/catalog.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './home.component.html'
})
export class HomeComponent implements AfterViewInit {
  private platformId = inject(PLATFORM_ID);
  @ViewChild('brandsRunway') brandsRunway?: ElementRef<HTMLElement>;

  tickerBrands = [
    'Skechers',
    'Crocs',
    'Pierre Cardin',
    'Lee Cooper',
    'Red Tape',
    'Abros',
    'Buckaroo',
    'Bata Bonkerz'
  ];
  featuredBrands = BRANDS.slice(0, 6);
  collections = COLLECTIONS;

  brandTrackProgress = signal(0);
  slidesPerView = signal(this.getSlidesPerView());
  tappedBrand = signal<string | null>(null);

  trackTransform = computed(() => {
    const perView = this.slidesPerView();
    const maxSteps = Math.max(0, this.featuredBrands.length - perView);
    const stepPercent = 100 / perView;
    const shift = -this.brandTrackProgress() * maxSteps * stepPercent;
    return `translate3d(${shift}%, 0, 0)`;
  });

  srcset = buildResponsiveSrcset;

  ngAfterViewInit(): void {
    this.slidesPerView.set(this.getSlidesPerView());
    this.updateBrandsProgress();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateBrandsProgress();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.slidesPerView.set(this.getSlidesPerView());
    this.updateBrandsProgress();
  }

  onHorizontalWheel(event: WheelEvent): void {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 4) {
      return;
    }

    const runway = this.brandsRunway?.nativeElement;
    if (!runway) {
      return;
    }

    const rect = runway.getBoundingClientRect();
    const insideRunway = rect.top <= 0 && rect.bottom >= window.innerHeight;
    if (!insideRunway) {
      return;
    }

    event.preventDefault();
    window.scrollBy({
      top: event.deltaX,
      behavior: 'auto'
    });
  }

  toggleBrandDetails(name: string): void {
    this.tappedBrand.update((current) => (current === name ? null : name));
  }

  private getSlidesPerView(): number {
    if (!isPlatformBrowser(this.platformId)) {
      return 2;
    }
    return window.innerWidth <= 980 ? 1 : 2;
  }

  private updateBrandsProgress(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const runway = this.brandsRunway?.nativeElement;
    if (!runway) {
      return;
    }

    const rect = runway.getBoundingClientRect();
    const maxScroll = runway.offsetHeight - window.innerHeight;
    if (maxScroll <= 0) {
      return;
    }

    const raw = -rect.top / maxScroll;
    this.brandTrackProgress.set(Math.max(0, Math.min(1, raw)));
  }
}
