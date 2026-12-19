import { Component, HostListener, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  COLLECTIONS,
  CollectionItem,
  FEATURED_COLLECTION_CARDS,
  buildResponsiveSrcset
} from '../../data/catalog.data';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

@Component({
  selector: 'app-collections',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './collections.component.html'
})
export class CollectionsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  collections = COLLECTIONS;
  featuredCards = FEATURED_COLLECTION_CARDS;
  selectedCollection = signal<CollectionItem | null>(null);
  srcset = buildResponsiveSrcset;

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const catParam = params['category'] as string | undefined;
      if (catParam) {
        const match = this.collections.find(
          (c) => c.id.toLowerCase() === catParam.toLowerCase()
        );
        this.selectedCollection.set(match ?? null);
      } else {
        this.selectedCollection.set(null);
      }
    });
  }

  openCollection(col: CollectionItem): void {
    this.selectedCollection.set(col);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: col.id },
      queryParamsHandling: 'merge'
    });
  }

  closeCollection(): void {
    this.selectedCollection.set(null);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: null },
      queryParamsHandling: 'merge'
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedCollection()) {
      this.closeCollection();
    }
  }
}
