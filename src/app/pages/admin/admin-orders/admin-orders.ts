import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { AdminOrder, OrderStatus } from '../../../core/models/order.model';
import { STATUS_LABELS } from '../../../core/order-labels';
import { AdminOrderService } from '../../../core/services/admin-order.service';
import { AdminNav } from '../../../components/admin-nav/admin-nav';

type StatusFilter = OrderStatus | '';

@Component({
  selector: 'app-admin-orders',
  imports: [CurrencyPipe, DatePipe, RouterLink, AdminNav],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css'
})
export class AdminOrders {
  private readonly adminOrders = inject(AdminOrderService);

  protected readonly filters: { value: StatusFilter; label: string }[] = [
    { value: 'PENDING', label: 'Pending' },
    { value: 'CONFIRMED', label: 'Confirmed' },
    { value: 'FULFILLED', label: 'Completed' },
    { value: 'CANCELLED', label: 'Cancelled' },
    { value: '', label: 'All' },
  ];
  protected readonly statusLabels = STATUS_LABELS;

  protected readonly status = signal<StatusFilter>('PENDING');
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly totalElements = signal(0);
  protected readonly orders = signal<AdminOrder[]>([]);
  protected readonly loading = signal(false);
  protected readonly failed = signal(false);

  constructor() {
    this.load();
  }

  protected selectStatus(value: StatusFilter): void {
    this.status.set(value);
    this.page.set(0);
    this.load();
  }

  protected goToPage(pageNumber: number): void {
    this.page.set(pageNumber);
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.failed.set(false);

    this.adminOrders.getOrders(this.status() || undefined, this.page()).subscribe({
      next: result => {
        this.orders.set(result.content);
        this.totalPages.set(result.totalPages);
        this.totalElements.set(result.totalElements);
        this.loading.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.loading.set(false);
      },
    });
  }
}