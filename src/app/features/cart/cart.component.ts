import { Component } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../models/cart-item.model';
import { OrderType } from '../../models/order.model';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
})
export class CartComponent {
  readonly items$ = this.cartService.items$;
  readonly summary$ = this.cartService.summary$;
  readonly orderType$ = this.cartService.orderType$;

  constructor(private cartService: CartService) {}

  setOrderType(orderType: OrderType): void {
    this.cartService.setOrderType(orderType);
  }

  onQuantityChange(cartItemId: string, quantity: number): void {
    this.cartService.updateQuantity(cartItemId, quantity);
  }

  removeItem(cartItemId: string): void {
    this.cartService.removeItem(cartItemId);
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  trackByCartItemId(_index: number, item: CartItem): string {
    return item.cartItemId;
  }
}
