import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AdminOrder, OrderStatus } from '../models/order.model';
import { Page } from '../models/page.model';

@Injectable({ providedIn: 'root' })
export class AdminOrderService {
  private readonly http = inject(HttpClient);
  private readonly base = '/api/admin/orders';

  getOrders(status?: OrderStatus, page = 0, size = 20): Observable<Page<AdminOrder>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (status) params = params.set('status', status);
    return this.http.get<Page<AdminOrder>>(this.base, { params });
  }

  getOrder(id: number): Observable<AdminOrder> {
    return this.http.get<AdminOrder>(`${this.base}/${id}`);
  }

  confirm(id: number, deliveryFee?: number): Observable<AdminOrder> {
    const body = deliveryFee === undefined ? {} : { deliveryFee };
    return this.http.post<AdminOrder>(`${this.base}/${id}/confirm`, body);
  }

  cancel(id: number, reason: string): Observable<AdminOrder> {
    return this.http.post<AdminOrder>(`${this.base}/${id}/cancel`, { reason });
  }

  markPaid(id: number): Observable<AdminOrder> {
    return this.http.post<AdminOrder>(`${this.base}/${id}/mark-paid`, {});
  }

  fulfil(id: number, collectPayment: boolean): Observable<AdminOrder> {
    return this.http.post<AdminOrder>(`${this.base}/${id}/fulfil`, { collectPayment });
  }
}