import { Component, inject, signal } from '@angular/core';

import { ServiceItem } from '../../core/models/service-item.model';
import { ServiceCatalogService } from '../../core/services/service-catalog.service';
import { whatsappLink } from '../../core/whatsapp';
import { ServiceIcon } from '../../components/service-icon/service-icon';

@Component({
  selector: 'app-services',
  imports: [ServiceIcon],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services {
  private readonly catalog = inject(ServiceCatalogService);

  protected readonly services = signal<ServiceItem[]>([]);
  protected readonly loading = signal(true);
  protected readonly failed = signal(false);

  constructor() {
    this.catalog.getServices().subscribe({
      next: services => {
        this.services.set(services);
        this.loading.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.loading.set(false);
      },
    });
  }

  protected requestLink(service: ServiceItem): string {
    return whatsappLink(
      `Hello Elohim Computers, I would like to request this service: ${service.name}`
    );
  }
}