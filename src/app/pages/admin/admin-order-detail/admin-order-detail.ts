import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

import { AdminOrder } from '../../../core/models/order.model';
import { apiErrorMessage } from '../../../core/api-error';
import { FULFILMENT_LABELS, PAYMENT_LABELS, STATUS_LABELS } from '../../../core/order-labels';
import { AdminOrderService } from '../../../core/services/admin-order.service';

@Component({
  selector: 'app-admin-order-detail',
  imports: [CurrencyPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './admin-order-detail.html',
  styleUrl: './admin-order-detail.css'
})
export class AdminOrderDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(AdminOrderService);
  private readonly id = Number(this.route.snapshot.paramMap.get('id'));

  protected readonly data = signal<AdminOrder | null>(null);
  protected readonly loading = signal(true);
  protected readonly notFound = signal(false);
  protected readonly error = signal('');
  protected readonly busy = signal(false);
  protected readonly actionError = signal('');

  protected deliveryFee: number | null = null;
  protected cancelReason = '';

  protected readonly statusLabels = STATUS_LABELS;
  protected readonly fulfilmentLabels = FULFILMENT_LABELS;
  protected readonly paymentLabels = PAYMENT_LABELS;

  constructor() {
    this.service.getOrder(this.id).subscribe({
      next: order => {
        this.data.set(order);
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

  protected confirmOrder(): void {
    const isDelivery = this.data()?.order.fulfilmentMethod === 'DELIVERY';
    const fee = isDelivery && this.deliveryFee !== null ? this.deliveryFee : undefined;
    this.run(this.service.confirm(this.id, fee));
  }

  protected cancelOrder(): void {
    const reason = this.cancelReason.trim();
    if (!reason) {
      this.actionError.set('Please enter a reason for cancelling.');
      return;
    }
    this.run(this.service.cancel(this.id, reason));
  }

  protected markPaid(): void {
    this.run(this.service.markPaid(this.id));
  }

  protected fulfil(collectPayment: boolean): void {
    this.run(this.service.fulfil(this.id, collectPayment));
  }

  private run(request: Observable<AdminOrder>): void {
    this.busy.set(true);
    this.actionError.set('');

    request.subscribe({
      next: updated => {
        this.data.set(updated);
        this.cancelReason = '';
        this.busy.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.busy.set(false);
        this.actionError.set(apiErrorMessage(err, 'That action failed. Please try again.'));
      },
    });
  }
}