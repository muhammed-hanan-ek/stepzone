import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="ft">
      <div class="cols">
        <div>
          <a routerLink="/" aria-label="StepZone Home">
            <img src="img/logo_dark.png" alt="StepZone Multi-Brand Footwear Logo" width="600" height="365" style="height:96px;width:auto;margin-left:-6px">
          </a>
          <p style="margin-top:18px;max-width:300px">
            Premium multi-brand footwear retail chain. Authentic brands, comfort and style under one roof.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <a routerLink="/">Home</a><br>
          <a routerLink="/about">About Us</a><br>
          <a routerLink="/brands">Brands</a><br>
          <a routerLink="/collections">Collections</a><br>
          <a routerLink="/showroom">Showroom &amp; Franchise</a><br>
          <a routerLink="/contact">Contact</a>
        </div>
        <div>
          <h4>Brands</h4>
          <a routerLink="/brands" [queryParams]="{ brand: 'Skechers' }">Skechers</a> &nbsp;·&nbsp;
          <a routerLink="/brands" [queryParams]="{ brand: 'Crocs' }">Crocs</a><br>
          <a routerLink="/brands" [queryParams]="{ brand: 'Pierre Cardin' }">Pierre Cardin</a><br>
          <a routerLink="/brands" [queryParams]="{ brand: 'Lee Cooper' }">Lee Cooper</a><br>
          <a routerLink="/brands" [queryParams]="{ brand: 'Red Tape' }">Red Tape</a><br>
          <a routerLink="/brands" [queryParams]="{ brand: 'Abros' }">Abros</a> &nbsp;·&nbsp;
          <a routerLink="/brands" [queryParams]="{ brand: 'Buckaroo' }">Buckaroo</a><br>
          <a routerLink="/brands" [queryParams]="{ brand: 'Bata Bonkerz' }">Bata Bonkerz</a>
        </div>
        <div>
          <h4>Head Office</h4>
          StepZone Enterprises India Pvt Ltd<br>
          316/1a1 Kappan (H), Padapparambu,<br>
          Kannamangalam, Malappuram,<br>
          Tirurangadi, Kerala, India – 676304<br>
          <a href="tel:+919935400404" style="color:#fff;font-weight:600">+91 99354 00404</a><br>
          <a href="tel:+918606400404" style="color:#fff;font-weight:600">+91 86064 00404</a><br>
          <a href="mailto:stepzone.india@gmail.com">stepzone.india&#64;gmail.com</a><br>
          <a href="https://www.instagram.com/stepzone944?utm_source=qr&amp;knvt=MWwzd3kxNGp6dGJ1OQ==" target="_blank" rel="noopener noreferrer">Instagram: &#64;stepzone944</a>
        </div>
      </div>
      <div class="cp">
        <span>© 2026 StepZone Enterprises India Pvt Ltd. All rights reserved.</span>
        <span>PROGRESS. ELEVATE. SUCCEED.</span>
      </div>
    </footer>
  `
})
export class FooterComponent {}
