import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string;
  path: string;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  private readonly baseUrl = 'https://www.stepzonein.com';
  private readonly defaultImage = 'https://www.stepzonein.com/img/hero.jpg';

  update(config: SeoConfig): void {
    const cleanPath = config.path.startsWith('/') ? config.path : `/${config.path}`;
    const canonicalUrl = `${this.baseUrl}${cleanPath === '/' ? '/' : cleanPath}`;
    const imageUrl = config.image
      ? config.image.startsWith('http')
        ? config.image
        : `${this.baseUrl}/${config.image.replace(/^\//, '')}`
      : this.defaultImage;

    this.title.setTitle(config.title);

    this.meta.updateTag({ name: 'description', content: config.description });
    this.meta.updateTag({ name: 'keywords', content: config.keywords });
    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    });

    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'StepZone' });
    this.meta.updateTag({ property: 'og:title', content: config.title });
    this.meta.updateTag({ property: 'og:description', content: config.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'og:image:alt', content: config.title });

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: config.title });
    this.meta.updateTag({ name: 'twitter:description', content: config.description });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });

    let canonical = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.doc.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    this.updateRouteSchema(config, canonicalUrl, imageUrl, cleanPath);
  }

  private updateRouteSchema(
    config: SeoConfig,
    canonicalUrl: string,
    imageUrl: string,
    cleanPath: string
  ): void {
    const scriptId = 'route-seo-jsonld';
    let script = this.doc.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = this.doc.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      this.doc.head.appendChild(script);
    }

    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${this.baseUrl}/`
      }
    ];

    if (cleanPath !== '/') {
      const label = cleanPath.replace(/^\//, '').replace(/-/g, ' ');
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: label.charAt(0).toUpperCase() + label.slice(1),
        item: canonicalUrl
      });
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          url: canonicalUrl,
          name: config.title,
          description: config.description,
          primaryImageOfPage: imageUrl,
          isPartOf: { '@id': `${this.baseUrl}/#website` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems
        }
      ]
    });
  }
}
