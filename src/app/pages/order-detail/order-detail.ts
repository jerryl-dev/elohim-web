import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Order } from '../../core/models/order.model';
import { apiErrorMessage } from '../../core/api-error';
import { FULFILMENT_LABELS, PAYMENT_LABELS, STATUS_LABELS } from '../../core/order-labels';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-order-detail',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.css'
})
export class OrderDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly orderService = inject(OrderService);

  protected readonly order = signal<Order | null>(null);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);
  protected readonly error = signal('');
  protected readonly actionError = signal('');
  protected readonly cancelling = signal(false);

  protected readonly statusLabels = STATUS_LABELS;
  protected readonly fulfilmentLabels = FULFILMENT_LABELS;
  protected readonly paymentLabels = PAYMENT_LABELS;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.orderService.getOrder(id).subscribe({
      next: order => {
        this.order.set(order);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        if (err.status === 404 || err.status === 400) {
          this.notFound.set(true);
        } else {
          this.error.set('Could not load this order. Please try again.');
        }
      },
    });
  }

  protected cancel(order: Order): void {
    if (!confirm('Cancel this order?')) return;

    this.cancelling.set(true);
    this.actionError.set('');

    this.orderService.cancelOrder(order.id).subscribe({
      next: updated => {
        this.order.set(updated);
        this.cancelling.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.cancelling.set(false);
        this.actionError.set(apiErrorMessage(err, 'Could not cancel the order.'));
      },
    });
  }
}