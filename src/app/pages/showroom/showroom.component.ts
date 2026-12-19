import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-showroom',
  standalone: true,
  imports: [RouterLink],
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
