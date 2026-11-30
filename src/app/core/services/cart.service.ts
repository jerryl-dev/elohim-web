import { Injectable, computed, effect, signal } from '@angular/core';

import { CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

const STORAGE_KEY = 'elohim_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly items = signal<CartItem[]>(this.load());

  readonly totalItems = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  readonly totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

  constructor() {
    effect(() => this.save(this.items()));
  }

  add(product: Product, quantity = 1): void {
    if (!product.inStock) return;

    this.items.update(items => {
      const existing = items.find(item => item.productId === product.id);

      if (existing) {
        return items.map(item =>
          item.productId === product.id
            ? {
                ...item,
                price: product.price,
                maxQuantity: product.stockQty,
                quantity: Math.min(item.quantity + quantity, product.stockQty),
              }
            : item
        );
      }

      return [
        ...items,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          imageUrl: product.imageUrl,
          quantity: Math.min(quantity, product.stockQty),
          maxQuantity: product.stockQty,
        },
      ];
    });
  }

  setQuantity(productId: number, quantity: number): void {
    if (quantity < 1) {
      this.remove(productId);
      return;
    }

    this.items.update(items =>
      items.map(item =>
        item.productId === productId
          ? { ...item, quantity: Math.min(quantity, item.maxQuantity) }
          : item
      )
    );
  }

  remove(productId: number): void {
    this.items.update(items => items.filter(item => item.productId !== productId));
  }

  clear(): void {
    this.items.set([]);
  }

  private load(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private save(items: CartItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be blocked or full; the cart still works in memory.
    }
  }
}