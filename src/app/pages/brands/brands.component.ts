import { Component, HostListener, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BRANDS, BRAND_CATEGORIES, BrandCategory, BrandItem } from '../../data/catalog.data';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './brands.component.html'
})
export class BrandsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categories = BRAND_CATEGORIES;
  brands = BRANDS;

  selectedCategory = signal<BrandCategory>('All');
  selectedBrand = signal<BrandItem | null>(null);
  activeModalImage = signal<string>('');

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
        if (matchedBrand) {
          this.selectedBrand.set(matchedBrand);
          this.activeModalImage.set(matchedBrand.image);
        }
      } else {
        this.selectedBrand.set(null);
      }
    });
  }

  selectCategory(category: BrandCategory): void {
    this.selectedCategory.set(category);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        category: category === 'All' ? null : category,
        brand: null
      },
      queryParamsHandling: 'merge'
    });
  }

  openBrand(brand: BrandItem): void {
    this.selectedBrand.set(brand);
    this.activeModalImage.set(brand.image);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { brand: brand.name },
      queryParamsHandling: 'merge'
    });
  }

  closeBrand(): void {
    this.selectedBrand.set(null);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { brand: null },
      queryParamsHandling: 'merge'
    });
  }

  setModalImage(img: string): void {
    this.activeModalImage.set(img);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedBrand()) {
      this.closeBrand();
    }
  }
}
