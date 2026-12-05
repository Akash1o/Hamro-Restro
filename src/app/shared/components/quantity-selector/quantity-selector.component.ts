import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-quantity-selector',
  templateUrl: './quantity-selector.component.html',
})
export class QuantitySelectorComponent {
  @Input() quantity = 1;
  @Input() min = 1;
  @Input() max = 99;
  @Input() compact = false;
  @Output() quantityChange = new EventEmitter<number>();

  decrease(): void {
    if (this.quantity > this.min) {
      this.quantityChange.emit(this.quantity - 1);
    }
  }

  increase(): void {
    if (this.quantity < this.max) {
      this.quantityChange.emit(this.quantity + 1);
    }
  }
}
