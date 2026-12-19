import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  BRANDS,
  BRAND_CATEGORIES,
  BrandCategory,
  buildResponsiveSrcset
} from '../../data/catalog.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './brands.component.html'
})
export class BrandsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categories = BRAND_CATEGORIES;
  brands = BRANDS;
  srcset = buildResponsiveSrcset;

  selectedCategory = signal<BrandCategory>('All');
  activeOverlayBrand = signal<string | null>(null);

  filteredBrands = computed(() => {
    const category = this.selectedCategory();
    if (category === 'All') {
      return this.brands;
    }
    return this.brands.filter((brand) => brand.categories.includes(category));
  });

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const categoryParam = params['category'] as string | undefined;
      if (categoryParam) {
        const matchedCat = this.categories.find(
          (cat) => cat.toLowerCase() === categoryParam.toLowerCase()
        );
        if (matchedCat) {
          this.selectedCategory.set(matchedCat);
        }
      } else {
        this.selectedCategory.set('All');
      }

      const brandParam = params['brand'] as string | undefined;
      if (brandParam) {
        const matchedBrand = this.brands.find(
          (b) => b.name.toLowerCase() === brandParam.toLowerCase()
        );
        this.activeOverlayBrand.set(matchedBrand ? matchedBrand.name : null);
      } else {
        this.activeOverlayBrand.set(null);
      }
    });
  }

  selectCategory(category: BrandCategory): void {
    this.selectedCategory.set(category);
    this.activeOverlayBrand.set(null);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        category: category === 'All' ? null : category,
        brand: null
      },
      queryParamsHandling: 'merge'
    });
  }

  toggleOverlay(brandName: string): void {
    this.activeOverlayBrand.update((current) => (current === brandName ? null : brandName));
  }
}
