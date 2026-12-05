import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { CustomizationOption, FoodItem } from '../../models/food.model';

@Component({
  selector: 'app-food-details',
  templateUrl: './food-details.component.html',
})
export class FoodDetailsComponent implements OnChanges {
  @Input() food: FoodItem | null = null;
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() addedToCart = new EventEmitter<FoodItem>();

  quantity = 1;
  selectedOptionIds = new Set<string>();
  imageFailed = false;

  constructor(private cartService: CartService) {}

  ngOnChanges(): void {
    this.quantity = 1;
    this.selectedOptionIds.clear();
    this.imageFailed = false;
  }

  get selectedCustomizations(): CustomizationOption[] {
    if (!this.food?.customizations) return [];
    return this.food.customizations.filter((opt) =>
      this.selectedOptionIds.has(opt.id)
    );
  }

  get unitPrice(): number {
    if (!this.food) return 0;
    const extras = this.selectedCustomizations.reduce(
      (sum, opt) => sum + opt.priceDelta,
      0
    );
    return this.food.price + extras;
  }

  get totalPrice(): number {
    return this.unitPrice * this.quantity;
  }

  isOptionSelected(optionId: string): boolean {
    return this.selectedOptionIds.has(optionId);
  }

  toggleOption(optionId: string): void {
    if (this.selectedOptionIds.has(optionId)) {
      this.selectedOptionIds.delete(optionId);
    } else {
      this.selectedOptionIds.add(optionId);
    }
  }

  closeModal(): void {
    this.visible = false;
    this.visibleChange.emit(false);
  }

  addToCart(): void {
    if (!this.food) return;
    this.cartService.addItem(
      this.food,
      this.quantity,
      this.selectedCustomizations
    );
    this.addedToCart.emit(this.food);
    this.closeModal();
  }
}
