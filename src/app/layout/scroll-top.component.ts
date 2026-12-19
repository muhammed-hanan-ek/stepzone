import { Component, HostListener, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-scroll-top',
  standalone: true,
  template: `
    <button
      type="button"
      class="scroll-top-btn"
      [class.visible]="visible()"
      (click)="scrollToTop()"
      aria-label="Scroll to top"
      title="Back to top">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true">
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  `
})
export class ScrollTopComponent implements OnInit {
  visible = signal(false);

  ngOnInit(): void {
    this.updateVisibility();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.updateVisibility();
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private updateVisibility(): void {
    this.visible.set((window.scrollY || document.documentElement.scrollTop || 0) > 260);
  }
}
