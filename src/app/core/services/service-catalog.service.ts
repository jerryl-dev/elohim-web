import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ServiceItem } from '../models/service-item.model';

@Injectable({ providedIn: 'root' })
export class ServiceCatalogService {
  private readonly http = inject(HttpClient);

  getServices(): Observable<ServiceItem[]> {
    return this.http.get<ServiceItem[]>('/api/services');
  }
}