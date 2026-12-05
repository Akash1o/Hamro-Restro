import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, take, takeUntil } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { OrderType, PaymentMethod } from '../../models/order.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent implements OnInit, OnDestroy {
  readonly items$ = this.cartService.items$;
  readonly summary$ = this.cartService.summary$;

  checkoutForm!: FormGroup;
  submitted = false;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.items$.pipe(take(1)).subscribe((items) => {
      if (items.length === 0) {
        this.router.navigate(['/cart']);
      }
    });

    this.checkoutForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phone: [
        '',
        [Validators.required, Validators.pattern(/^[0-9+\-\s()]{7,20}$/)],
      ],
      email: ['', [Validators.required, Validators.email]],
      orderType: ['delivery' as OrderType, Validators.required],
      address: ['', [Validators.required, Validators.minLength(5)]],
      instructions: [''],
      paymentMethod: ['cash_on_delivery' as PaymentMethod, Validators.required],
    });

    this.checkoutForm
      .get('orderType')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((orderType: OrderType) => {
        this.cartService.setOrderType(orderType);
        const addressControl = this.checkoutForm.get('address');
        const paymentControl = this.checkoutForm.get('paymentMethod');

        if (orderType === 'delivery') {
          addressControl?.setValidators([
            Validators.required,
            Validators.minLength(5),
          ]);
          if (paymentControl?.value === 'pay_at_restaurant') {
            paymentControl?.setValue('cash_on_delivery');
          }
        } else {
          addressControl?.clearValidators();
          if (paymentControl?.value === 'cash_on_delivery') {
            paymentControl?.setValue('pay_at_restaurant');
          }
        }
        addressControl?.updateValueAndValidity();
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get orderType(): OrderType {
    return this.checkoutForm.get('orderType')?.value;
  }

  get paymentMethod(): PaymentMethod {
    return this.checkoutForm.get('paymentMethod')?.value;
  }

  hasError(controlName: string): boolean {
    const control = this.checkoutForm.get(controlName);
    return !!(
      control &&
      control.invalid &&
      (control.dirty || control.touched || this.submitted)
    );
  }

  setOrderType(type: OrderType): void {
    this.checkoutForm.get('orderType')?.setValue(type);
  }

  setPaymentMethod(method: PaymentMethod): void {
    this.checkoutForm.get('paymentMethod')?.setValue(method);
  }

  placeOrder(): void {
    this.submitted = true;
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    let createdOrderId = '';
    this.items$.pipe(take(1)).subscribe((items) => {
      this.summary$.pipe(take(1)).subscribe((summary) => {
        const val = this.checkoutForm.value;
        const order = this.orderService.placeOrder({
          customer: {
            fullName: val.fullName.trim(),
            phone: val.phone.trim(),
            email: val.email.trim(),
            address: val.orderType === 'delivery' ? val.address.trim() : undefined,
            instructions: val.instructions?.trim() || undefined,
          },
          orderType: val.orderType,
          paymentMethod: val.paymentMethod,
          items,
          summary,
        });
        createdOrderId = order.orderId;
      });
    });

    if (createdOrderId) {
      this.router.navigate(['/order-confirmation', createdOrderId]);
    }
  }
}
