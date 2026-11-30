export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'FULFILLED' | 'CANCELLED';
export type PaymentStatus = 'UNPAID' | 'PAID';
export type PaymentMethod = 'MPESA_ONLINE' | 'ON_HANDOVER';
export type FulfilmentMethod = 'PICKUP' | 'DELIVERY';

export interface OrderLine {
  productId: number;
  name: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: number;
  status: OrderStatus;
  fulfilmentMethod: FulfilmentMethod;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  contactName: string;
  contactPhone: string;
  deliveryAddress: string | null;
  notes: string | null;
  itemsTotal: number;
  deliveryFee: number;
  totalAmount: number;
  cancelReason: string | null;
  createdAt: string;
  confirmedAt: string | null;
  canCancel: boolean;
  canPayOnline: boolean;
  items: OrderLine[];
}

export interface AdminOrder {
  customerName: string;
  customerEmail: string;
  canConfirm: boolean;
  canCancel: boolean;
  canMarkPaid: boolean;
  canFulfil: boolean;
  order: Order;
}

export interface PlaceOrderInput {
  items: { productId: number; quantity: number }[];
  fulfilmentMethod: FulfilmentMethod;
  paymentMethod: PaymentMethod;
  contactName: string;
  contactPhone: string;
  deliveryAddress?: string;
  notes?: string;
}