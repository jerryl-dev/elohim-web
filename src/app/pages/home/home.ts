import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Product } from '../../core/models/product.model';
import { ServiceItem } from '../../core/models/service-item.model';
import { ProductService } from '../../core/services/product.service';
import { ServiceCatalogService } from '../../core/services/service-catalog.service';
import { whatsappLink } from '../../core/whatsapp';
import { ProductCard } from '../../components/product-card/product-card';
import { ServiceIcon } from '../../components/service-icon/service-icon';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard, ServiceIcon],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  private readonly productService = inject(ProductService);
  private readonly catalog = inject(ServiceCatalogService);

  protected readonly featured = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly failed = signal(false);

  protected readonly services = signal<ServiceItem[]>([]);

  protected readonly contactLink = whatsappLink(
    'Hello Elohim Computers, I would like to make an enquiry.'
  );

  constructor() {
    this.productService.getProducts({ featured: true, size: 4 }).subscribe({
      next: page => {
        this.featured.set(page.content);
        this.loading.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.loading.set(false);
      },
    });

    this.catalog.getServices().subscribe({
      next: services => this.services.set(services.slice(0, 4)),
    });
  }
}