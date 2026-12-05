import { CartItem, CartSummary } from './cart-item.model';

export type OrderType = 'delivery' | 'pickup';
export type PaymentMethod =
  | 'cash_on_delivery'
  | 'pay_at_restaurant'
  | 'esewa'
  | 'khalti';

export interface CustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  address?: string;
  instructions?: string;
}

export interface Order {
  orderId: string;
  createdAt: string;
  customer: CustomerInfo;
  orderType: OrderType;
  paymentMethod: PaymentMethod;
  items: CartItem[];
  summary: CartSummary;
  estimatedTime: string;
}
