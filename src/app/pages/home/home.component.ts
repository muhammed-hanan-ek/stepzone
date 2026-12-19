import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BRANDS, COLLECTIONS } from '../../data/catalog.data';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  tickerBrands = ['Skechers', 'Crocs', 'Lee Cooper', 'Red Tape', 'Abros', 'Buckaroo', 'Bata Bonkerz'];
  featuredBrands = BRANDS.slice(0, 6);
  collections = COLLECTIONS;
}
