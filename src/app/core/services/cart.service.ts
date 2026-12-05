import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { CartItem, CartSummary } from '../../models/cart-item.model';
import { CustomizationOption, FoodItem } from '../../models/food.model';
import { OrderType } from '../../models/order.model';

const CART_STORAGE_KEY = 'hamro_restro_cart';
const DEFAULT_DELIVERY_FEE = 100;
const DEFAULT_TAX_RATE = 0.13;

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly itemsSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  private readonly orderTypeSubject = new BehaviorSubject<OrderType>('delivery');

  readonly items$: Observable<CartItem[]> = this.itemsSubject.asObservable();
  readonly orderType$: Observable<OrderType> = this.orderTypeSubject.asObservable();

  readonly summary$: Observable<CartSummary> = combineLatest([
    this.items$,
    this.orderType$,
  ]).pipe(
    map(([items, orderType]) => this.calculateSummary(items, orderType))
  );

  readonly itemCount$: Observable<number> = this.items$.pipe(
    map((items) => items.reduce((sum, item) => sum + item.quantity, 0))
  );

  setOrderType(orderType: OrderType): void {
    this.orderTypeSubject.next(orderType);
  }

  addItem(
    food: FoodItem,
    quantity: number = 1,
    selectedCustomizations: CustomizationOption[] = []
  ): void {
    const safeQuantity = Math.max(1, Math.floor(quantity));
    const cartItemId = this.buildCartItemId(food.id, selectedCustomizations);
    const customizationsTotal = selectedCustomizations.reduce(
      (sum, opt) => sum + opt.priceDelta,
      0
    );
    const unitTotal = this.roundCurrency(food.price + customizationsTotal);

    const currentItems = [...this.itemsSubject.value];
    const existingIndex = currentItems.findIndex(
      (item) => item.cartItemId === cartItemId
    );

    if (existingIndex > -1) {
      const existing = currentItems[existingIndex];
      const newQuantity = existing.quantity + safeQuantity;
      currentItems[existingIndex] = {
        ...existing,
        quantity: newQuantity,
        lineTotal: this.roundCurrency(unitTotal * newQuantity),
      };
    } else {
      currentItems.push({
        cartItemId,
        food,
        quantity: safeQuantity,
        selectedCustomizations,
        unitTotal,
        lineTotal: this.roundCurrency(unitTotal * safeQuantity),
      });
    }

    this.updateCart(currentItems);
  }

  updateQuantity(cartItemId: string, quantity: number): void {
    const safeQuantity = Math.floor(quantity);
    if (safeQuantity < 1) {
      this.removeItem(cartItemId);
      return;
    }

    const updated = this.itemsSubject.value.map((item) =>
      item.cartItemId === cartItemId
        ? {
            ...item,
            quantity: safeQuantity,
            lineTotal: this.roundCurrency(item.unitTotal * safeQuantity),
          }
        : item
    );

    this.updateCart(updated);
  }

  removeItem(cartItemId: string): void {
    const updated = this.itemsSubject.value.filter(
      (item) => item.cartItemId !== cartItemId
    );
    this.updateCart(updated);
  }

  clearCart(): void {
    this.updateCart([]);
  }

  private calculateSummary(items: CartItem[], orderType: OrderType): CartSummary {
    const subtotal = this.roundCurrency(
      items.reduce((sum, item) => sum + item.lineTotal, 0)
    );
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const deliveryFee =
      items.length > 0 && orderType === 'delivery' ? DEFAULT_DELIVERY_FEE : 0;
    const tax = this.roundCurrency(subtotal * DEFAULT_TAX_RATE);
    const total = this.roundCurrency(subtotal + deliveryFee + tax);

    return { subtotal, deliveryFee, tax, total, itemCount };
  }

  private buildCartItemId(
    foodId: string,
    customizations: CustomizationOption[]
  ): string {
    const optIds = customizations
      .map((c) => c.id)
      .sort()
      .join('|');
    return optIds ? `${foodId}__${optIds}` : foodId;
  }

  private updateCart(items: CartItem[]): void {
    this.itemsSubject.next(items);
    this.saveCart(items);
  }

  private loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private saveCart(items: CartItem[]): void {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  private roundCurrency(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
