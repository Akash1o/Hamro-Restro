import { Injectable } from '@angular/core';
import { CartItem, CartSummary } from '../../models/cart-item.model';
import {
  CustomerInfo,
  Order,
  OrderType,
  PaymentMethod,
} from '../../models/order.model';
import { CartService } from './cart.service';

const ORDERS_STORAGE_KEY = 'hamro_restro_orders';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private cartService: CartService) {}

  placeOrder(params: {
    customer: CustomerInfo;
    orderType: OrderType;
    paymentMethod: PaymentMethod;
    items: CartItem[];
    summary: CartSummary;
  }): Order {
    const order: Order = {
      orderId: this.generateOrderId(),
      createdAt: new Date().toISOString(),
      customer: params.customer,
      orderType: params.orderType,
      paymentMethod: params.paymentMethod,
      items: params.items,
      summary: params.summary,
      estimatedTime:
        params.orderType === 'delivery' ? '25–35 mins' : '15–20 mins',
    };

    const existingOrders = this.getOrderHistory();
    existingOrders.unshift(order);
    this.saveOrders(existingOrders);
    this.cartService.clearCart();

    return order;
  }

  getOrderById(orderId: string): Order | undefined {
    return this.getOrderHistory().find((order) => order.orderId === orderId);
  }

  getOrderHistory(): Order[] {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveOrders(orders: Order[]): void {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  private generateOrderId(): string {
    const year = new Date().getFullYear();
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return `HR-${year}-${randomPart}`;
  }
}
