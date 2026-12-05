import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { CartItem } from '../../models/cart-item.model';
import { Order, PaymentMethod } from '../../models/order.model';

@Component({
  selector: 'app-order-confirmation',
  templateUrl: './order-confirmation.component.html',
})
export class OrderConfirmationComponent implements OnInit {
  order: Order | undefined;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    const orderId = this.route.snapshot.paramMap.get('id');
    if (orderId) {
      this.order = this.orderService.getOrderById(orderId);
    }
  }

  formatCustomizations(item: CartItem): string {
    return item.selectedCustomizations.map((opt) => opt.name).join(', ');
  }

  formatPaymentMethod(method: PaymentMethod): string {
    const labels: Record<PaymentMethod, string> = {
      cash_on_delivery: 'Cash on Delivery',
      pay_at_restaurant: 'Pay at Restaurant',
      esewa: 'eSewa Wallet',
      khalti: 'Khalti Wallet',
    };
    return labels[method];
  }
}
