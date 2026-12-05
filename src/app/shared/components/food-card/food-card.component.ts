import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FoodItem } from '../../../models/food.model';

@Component({
  selector: 'app-food-card',
  templateUrl: './food-card.component.html',
})
export class FoodCardComponent {
  @Input() food!: FoodItem;
  @Output() selectFood = new EventEmitter<FoodItem>();
  @Output() quickAdd = new EventEmitter<FoodItem>();

  imageFailed = false;

  onCardClick(): void {
    this.selectFood.emit(this.food);
  }

  onAddClick(event: Event): void {
    event.stopPropagation();
    this.quickAdd.emit(this.food);
  }

  onImageError(): void {
    this.imageFailed = true;
  }
}
