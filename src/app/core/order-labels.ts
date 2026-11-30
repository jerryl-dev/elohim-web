import { FulfilmentMethod, OrderStatus, PaymentMethod } from './models/order.model';

export const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: 'Waiting for confirmation',
  CONFIRMED: 'Confirmed',
  FULFILLED: 'Completed',
  CANCELLED: 'Cancelled',
};

export const FULFILMENT_LABELS: Record<FulfilmentMethod, string> = {
  PICKUP: 'Pickup from the shop',
  DELIVERY: 'Delivery',
};

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  MPESA_ONLINE: 'M-Pesa (online)',
  ON_HANDOVER: 'Pay at pickup or delivery',
};