import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-showroom',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './showroom.component.html'
})
export class ShowroomComponent {
  floorplanOpen = signal(false);

  openFloorplan(): void {
    this.floorplanOpen.set(true);
  }

  closeFloorplan(): void {
    this.floorplanOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.floorplanOpen()) {
      this.closeFloorplan();
    }
  }
}
