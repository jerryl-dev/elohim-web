import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Product } from '../../../core/models/product.model';
import { apiErrorMessage } from '../../../core/api-error';
import { AdminProductService } from '../../../core/services/admin-product.service';
import { ProductService } from '../../../core/services/product.service';
import { AdminNav } from '../../../components/admin-nav/admin-nav';

@Component({
  selector: 'app-admin-products',
  imports: [CurrencyPipe, FormsModule, RouterLink, AdminNav],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css'
})
export class AdminProducts {
  private readonly productService = inject(ProductService);
  private readonly adminProducts = inject(AdminProductService);

  protected readonly products = signal<Product[]>([]);
  protected readonly page = signal(0);
  protected readonly totalPages = signal(0);
  protected readonly totalElements = signal(0);
  protected readonly loading = signal(false);
  protected readonly failed = signal(false);
  protected readonly actionError = signal('');

  protected readonly appliedSearch = signal('');
  protected searchText = '';

  constructor() {
    this.load();
  }

  protected onSearch(): void {
    this.appliedSearch.set(this.searchText.trim());
    this.page.set(0);
    this.load();
  }

  protected clearSearch(): void {
    this.searchText = '';
    this.onSearch();
  }

  protected goToPage(pageNumber: number): void {
    this.page.set(pageNumber);
    this.load();
  }

  protected remove(product: Product): void {
    if (!confirm(`Delete "${product.name}"? This cannot be undone.`)) return;

    this.actionError.set('');
    this.adminProducts.remove(product.id).subscribe({
      next: () => {
        if (this.products().length === 1 && this.page() > 0) {
          this.page.set(this.page() - 1);
        }
        this.load();
      },
      error: (err: HttpErrorResponse) => {
        this.actionError.set(apiErrorMessage(err, 'Could not delete the product.'));
      },
    });
  }

  private load(): void {
    this.loading.set(true);
    this.failed.set(false);

    this.productService
      .getProducts({
        page: this.page(),
        size: 20,
        q: this.appliedSearch() || undefined,
      })
      .subscribe({
        next: result => {
          this.products.set(result.content);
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