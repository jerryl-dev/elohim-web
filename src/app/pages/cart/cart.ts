import { Component, computed, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CartService } from '../../core/services/cart.service';
import { cartOrderMessage, whatsappLink } from '../../core/whatsapp';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  protected readonly cart = inject(CartService);

  protected readonly whatsappUrl = computed(() =>
    whatsappLink(cartOrderMessage(this.cart.items(), this.cart.totalPrice()))
  );
}