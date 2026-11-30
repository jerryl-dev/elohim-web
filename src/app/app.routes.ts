import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Shop } from './pages/shop/shop';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { adminGuard, authGuard } from './core/guards/auth.guard';
import { AdminOrders } from './pages/admin/admin-orders/admin-orders';
import { AdminOrderDetail } from './pages/admin/admin-order-detail/admin-order-detail';
import { Account } from './pages/account/account';
import { About } from './pages/about/about';
import { Services } from './pages/services/services';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { Orders } from './pages/orders/orders';
import { OrderDetail } from './pages/order-detail/order-detail';
import { AdminProducts } from './pages/admin/admin-products/admin-products';
import { AdminProductForm } from './pages/admin/admin-product-form/admin-product-form';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home },
  { path: 'shop', component: Shop },
  { path: 'shop/:id', component: ProductDetail },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'account', component: Account, canActivate: [authGuard] },
  { path: 'services', component: Services },
  { path: 'about', component: About },
  { path: 'cart', component: Cart },
  { path: 'checkout', component: Checkout, canActivate: [authGuard] },
  { path: 'orders', component: Orders, canActivate: [authGuard] },
  { path: 'orders/:id', component: OrderDetail, canActivate: [authGuard] },
  { path: 'admin/orders', component: AdminOrders, canActivate: [authGuard, adminGuard] },
  { path: 'admin/orders/:id', component: AdminOrderDetail, canActivate: [authGuard, adminGuard] },
  { path: 'admin/products', component: AdminProducts, canActivate: [authGuard, adminGuard] },
  { path: 'admin/products/new', component: AdminProductForm, canActivate: [authGuard, adminGuard] },
  { path: 'admin/products/:id/edit', component: AdminProductForm, canActivate: [authGuard, adminGuard] },
  { path: '**', redirectTo: '' },
];