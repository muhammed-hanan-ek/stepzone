import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-showroom',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './showroom.component.html'
})
export class ShowroomComponent {}
