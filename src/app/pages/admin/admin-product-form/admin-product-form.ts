import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { Category } from '../../../core/models/category.model';
import { ProductInput } from '../../../core/models/product.model';
import { apiErrorMessage } from '../../../core/api-error';
import { AdminProductService } from '../../../core/services/admin-product.service';
import { CategoryService } from '../../../core/services/category.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-admin-product-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './admin-product-form.html',
  styleUrl: './admin-product-form.css'
})
export class AdminProductForm {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly products = inject(ProductService);
  private readonly adminProducts = inject(AdminProductService);
  private readonly categoryService = inject(CategoryService);

  // null means "Add"; a number means "Edit that product"
  protected readonly id: number | null = this.route.snapshot.paramMap.has('id')
    ? Number(this.route.snapshot.paramMap.get('id'))
    : null;
  protected readonly isEdit = this.id !== null;

  protected readonly categories = signal<Category[]>([]);
  protected readonly loading = signal(this.isEdit);
  protected readonly notFound = signal(false);
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal('');

  protected name = '';
  protected specs = '';
  protected price: number | null = null;
  protected stockQty: number | null = 0;
  protected imageUrl = '';
  protected featured = false;
  protected categoryId: number | null = null;

  constructor() {
    this.categoryService.getCategories().subscribe({
      next: categories => this.categories.set(categories),
    });

    if (this.id !== null) {
      this.products.getProduct(this.id).subscribe({
        next: product => {
          this.name = product.name;
          this.specs = product.specs ?? '';
          this.price = product.price;
          this.stockQty = product.stockQty;
          this.imageUrl = product.imageUrl ?? '';
          this.featured = product.featured;
          this.categoryId = product.category.id;
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.notFound.set(true);
        },
      });
    }
  }

  protected onSubmit(): void {
    if (this.price === null || this.categoryId === null) return;

    this.saving.set(true);
    this.errorMessage.set('');

    const input: ProductInput = {
      name: this.name.trim(),
      specs: this.specs.trim(),
      price: this.price,
      stockQty: this.stockQty ?? 0,
      imageUrl: this.imageUrl.trim(),
      featured: this.featured,
      categoryId: this.categoryId,
    };

    const request =
      this.id === null
        ? this.adminProducts.create(input)
        : this.adminProducts.update(this.id, input);

    request.subscribe({
      next: () => this.router.navigate(['/admin/products']),
      error: (err: HttpErrorResponse) => {
        this.saving.set(false);
        this.errorMessage.set(
          err.status === 403
            ? 'You are not allowed to do that. Make sure you are logged in as an admin.'
            : apiErrorMessage(err, 'Could not save the product. Please try again.')
        );
      },
    });
  }
}