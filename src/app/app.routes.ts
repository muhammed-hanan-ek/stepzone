import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { BrandsComponent } from './pages/brands/brands.component';
import { CollectionsComponent } from './pages/collections/collections.component';
import { ShowroomComponent } from './pages/showroom/showroom.component';
import { ContactComponent } from './pages/contact/contact.component';
import { SeoConfig } from './services/seo.service';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'StepZone – Multi-Brand Footwear Store & Franchise in India',
    data: {
      seo: {
        title: 'StepZone – Multi-Brand Footwear Store & Franchise in India',
        description:
          'StepZone is a premium multi-brand footwear retail chain in India offering authentic Skechers, Crocs, Pierre Cardin, Lee Cooper, Red Tape, Abros, Buckaroo, ID, Bata, Bonkerz, handbags, and travel luggage.',
        keywords:
          'StepZone, StepZone footwear, multi-brand shoe store India, footwear showroom Kerala, Skechers, Crocs, Pierre Cardin shoes, Lee Cooper, Red Tape, Abros, Buckaroo, footwear franchise India',
        path: '/',
        image: 'img/hero.jpg'
      } satisfies SeoConfig
    }
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About Us – StepZone Multi-Brand Footwear Retail Chain',
    data: {
      seo: {
        title: 'About Us – StepZone Multi-Brand Footwear Retail Chain',
        description:
          'Learn about StepZone Enterprises India Pvt Ltd — our story, values, vision, and mission to deliver authentic footwear and lifestyle brands across India and the Middle East.',
        keywords:
          'About StepZone, StepZone Enterprises India Pvt Ltd, Tirurangadi Kerala footwear company, multi-brand footwear chain India, Middle East footwear retail',
        path: '/about',
        image: 'img/about.jpg'
      } satisfies SeoConfig
    }
  },
  {
    path: 'brands',
    component: BrandsComponent,
    title: 'Our Brands – Skechers, Crocs, Pierre Cardin & More | StepZone',
    data: {
      seo: {
        title: 'Our Brands – Skechers, Crocs, Pierre Cardin & More | StepZone',
        description:
          'Explore authentic sports, casual, formal, sandals, and women’s footwear brands at StepZone: Skechers, Crocs, Pierre Cardin, Lee Cooper, Red Tape, Abros, Buckaroo, ID, Bata, Bonkerz, Happenstance, and Chupps.',
        keywords:
          'StepZone brands, Skechers India, Crocs clogs, Pierre Cardin Paris shoes, Lee Cooper footwear, Red Tape sneakers, Abros running shoes, Buckaroo leather shoes, ID boots, Bata, Bonkerz, Chupps slides',
        path: '/brands',
        image: 'img/multi.jpg'
      } satisfies SeoConfig
    }
  },
  {
    path: 'collections',
    component: CollectionsComponent,
    title: 'Collections – Footwear, Women’s Bags, Travel & Accessories | StepZone',
    data: {
      seo: {
        title: 'Collections – Footwear, Women’s Bags, Travel & Accessories | StepZone',
        description:
          'Shop men’s and women’s footwear, handbags, hard-shell travel luggage, backpacks, and genuine leather belts & wallets at StepZone showrooms.',
        keywords:
          'StepZone collections, sports casual formal shoes, women sandals and handbags, travel trolley luggage backpacks, genuine leather belts and wallets',
        path: '/collections',
        image: 'img/bags.jpg'
      } satisfies SeoConfig
    }
  },
  {
    path: 'showroom',
    component: ShowroomComponent,
    title: 'Showroom & Franchise Opportunities | StepZone Footwear India',
    data: {
      seo: {
        title: 'Showroom & Franchise Opportunities | StepZone Footwear India',
        description:
          'Open a StepZone multi-brand footwear showroom in leading malls or prime retail streets with modern showroom design and curated global brands.',
        keywords:
          'StepZone franchise, footwear franchise India, shoe store franchise Kerala, retail franchise opportunity, multi-brand footwear showroom',
        path: '/showroom',
        image: 'img/store.jpg'
      } satisfies SeoConfig
    }
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact & Trade Enquiry | StepZone Enterprises India Pvt Ltd',
    data: {
      seo: {
        title: 'Contact & Trade Enquiry | StepZone Enterprises India Pvt Ltd',
        description:
          'Contact StepZone Enterprises India Pvt Ltd in Tirurangadi, Malappuram, Kerala for footwear franchise enquiries, brand partnerships, and trade support (+91 95394 00404).',
        keywords:
          'Contact StepZone, StepZone head office Kerala, StepZone trade enquiry, +91 95394 00404, stepzone.india@gmail.com, footwear franchise contact',
        path: '/contact',
        image: 'img/endhero.jpg'
      } satisfies SeoConfig
    }
  },
  { path: '**', redirectTo: '' }
];
