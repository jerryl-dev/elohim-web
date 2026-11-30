import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { FulfilmentMethod, PaymentMethod, PlaceOrderInput } from '../../core/models/order.model';
import { apiErrorMessage } from '../../core/api-error';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  imports: [CurrencyPipe, FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {
  private readonly cart = inject(CartService);
  private readonly auth = inject(AuthService);
  private readonly orders = inject(OrderService);
  private readonly router = inject(Router);

  protected readonly items = this.cart.items;
  protected readonly totalPrice = this.cart.totalPrice;

  protected readonly fulfilment = signal<FulfilmentMethod>('PICKUP');
  protected readonly payment = signal<PaymentMethod>('ON_HANDOVER');

  protected contactName = this.auth.currentUser()?.fullName ?? '';
  protected contactPhone = '';
  protected deliveryAddress = '';
  protected notes = '';

  protected readonly submitting = signal(false);
  protected readonly errorMessage = signal('');

  protected onSubmit(): void {
    if (this.items().length === 0) return;

    this.submitting.set(true);
    this.errorMessage.set('');

    const input: PlaceOrderInput = {
      items: this.items().map(item => ({
        productId: item.productId,
        quantity: item.quantity,
      })),
      fulfilmentMethod: this.fulfilment(),
      paymentMethod: this.payment(),
      contactName: this.contactName.trim(),
      contactPhone: this.contactPhone.trim(),
      notes: this.notes.trim() || undefined,
    };

    if (this.fulfilment() === 'DELIVERY') {
      input.deliveryAddress = this.deliveryAddress.trim();
    }

    this.orders.placeOrder(input).subscribe({
      next: order => {
        this.cart.clear();
        this.router.navigate(['/orders', order.id]);
      },
      error: (err: HttpErrorResponse) => {
        this.submitting.set(false);
        this.errorMessage.set(
          err.status === 401
            ? 'Your session has expired. Please log in again to place your order.'
            : apiErrorMessage(err, 'Could not place your order. Please try again.')
        );
      },
    });
  }
}