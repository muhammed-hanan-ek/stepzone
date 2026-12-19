import { isPlatformBrowser } from '@angular/common';
import { Component, OnDestroy, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';

interface FootwearIcon {
  id: string;
  label: string;
}

@Component({
  selector: 'app-page-loader',
  standalone: true,
  template: `
    @if (visible()) {
      <div class="page-loader" role="status" aria-live="polite" aria-label="Loading page">
        <div class="page-loader-inner">
          <div class="page-loader-icon-ring">
            @for (idx of [activeIndex()]; track idx) {
              <div class="page-loader-icon" [attr.aria-label]="activeIcon().label">
                @switch (activeIcon().id) {
                  @case ('sneaker') {
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M8 42h48v6a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4v-6Z" fill="#CC2027" stroke="currentColor" />
                      <path d="M10 42V23c0-2 2-3 4-2 5 4 9 5 14 2l4-4 10 10c4 3 10 4 13 7 1 1 1 3 1 6H10Z" />
                      <path d="M32 23l-4 4M36 27l-4 4M40 31l-4 4" stroke="#CC2027" stroke-width="2.5" />
                      <path d="M16 34h12" stroke="#fff" stroke-width="2" />
                    </svg>
                  }
                  @case ('heel') {
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 22v28h5V34c7 0 15 11 22 14 6 2 14 2 17-1 2-2 1-5-3-6-7-2-15-8-22-17-3-4-7-5-11-4-4 1-6 3-8 2Z" />
                      <path d="M12 34v16h5V34h-5Z" fill="#CC2027" />
                      <path d="M35 46c6 3 16 4 21 1" stroke="#CC2027" stroke-width="2.5" />
                    </svg>
                  }
                  @case ('boot') {
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 45h40v5a2 2 0 0 1-2 2H34v-3h-8v3H14a2 2 0 0 1-2-2v-5Z" fill="#CC2027" />
                      <path d="M15 45V14h16v17l13 5c5 2 8 5 8 9H15Z" />
                      <path d="M15 19h16" stroke="#CC2027" stroke-width="3" />
                      <path d="M26 24h5M26 29h5" stroke="#fff" stroke-width="2" />
                    </svg>
                  }
                  @case ('loafer') {
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M8 43h48v4a3 3 0 0 1-3 3H34v-2H22v2H11a3 3 0 0 1-3-3v-4Z" fill="#CC2027" />
                      <path d="M10 43V27c0-2 2-3 4-2 5 4 11 4 16 0l4-3c6 5 14 7 20 12 2 2 2 5 2 9H10Z" />
                      <path d="M28 29l9 5" stroke="#CC2027" stroke-width="3" />
                    </svg>
                  }
                  @case ('slide') {
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M8 40c14 3 34 3 48-2 2 4 1 9-3 10-14 4-32 4-42 0-3-1-4-5-3-8Z" />
                      <path d="M22 41c1-11 6-17 15-17 8 0 12 6 12 16-8 2-18 2-27 1Z" fill="#CC2027" />
                      <path d="M28 32h14" stroke="#fff" stroke-width="2" />
                    </svg>
                  }
                  @case ('clog') {
                    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M10 41h44v6a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3v-6Z" fill="#CC2027" />
                      <path d="M12 41V27c0-3 3-5 7-4 6 2 10 1 15-2 7-3 17 2 20 11 1 3 1 6 0 9H12Z" />
                      <circle cx="38" cy="30" r="1.5" fill="#fff" stroke="none" />
                      <circle cx="44" cy="31" r="1.5" fill="#fff" stroke="none" />
                      <circle cx="41" cy="35" r="1.5" fill="#fff" stroke="none" />
                      <path d="M14 27l-5 9" stroke="#CC2027" stroke-width="3" />
                    </svg>
                  }
                }
              </div>
            }
          </div>

          <div class="page-loader-brand">STEP<span class="red">ZONE</span></div>
          <div class="page-loader-label">{{ activeIcon().label }}</div>

          <div class="page-loader-track" aria-hidden="true">
            <div class="page-loader-fill"></div>
          </div>
        </div>
      </div>
    }
  `
})
export class PageLoaderComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private cycleTimer?: ReturnType<typeof setInterval>;
  private hideTimer?: ReturnType<typeof setTimeout>;

  private readonly durationMs = 3000;
  private readonly cycleMs = 380;

  readonly icons: FootwearIcon[] = [
    { id: 'sneaker', label: 'Sports & Sneakers' },
    { id: 'heel', label: 'Women’s Heels' },
    { id: 'boot', label: 'Boots & High-Tops' },
    { id: 'loafer', label: 'Formal & Loafers' },
    { id: 'slide', label: 'Sandals & Slides' },
    { id: 'clog', label: 'Comfort Clogs' }
  ];

  visible = signal(isPlatformBrowser(this.platformId));
  activeIndex = signal(0);

  activeIcon = computed(() => this.icons[this.activeIndex()]);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startLoader();
    }
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }

  private startLoader(): void {
    this.clearTimers();
    this.visible.set(true);
    this.activeIndex.set(0);

    this.cycleTimer = setInterval(() => {
      this.activeIndex.update((index) => (index + 1) % this.icons.length);
    }, this.cycleMs);

    this.hideTimer = setTimeout(() => {
      this.visible.set(false);
      this.clearTimers();
    }, this.durationMs);
  }

  private clearTimers(): void {
    if (this.cycleTimer !== undefined) {
      clearInterval(this.cycleTimer);
      this.cycleTimer = undefined;
    }
    if (this.hideTimer !== undefined) {
      clearTimeout(this.hideTimer);
      this.hideTimer = undefined;
    }
  }
}
