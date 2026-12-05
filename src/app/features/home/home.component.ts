import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { CartService } from '../../core/services/cart.service';
import { FoodService } from '../../core/services/food.service';
import { FoodCategory, FoodItem } from '../../models/food.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  readonly restaurant$ = this.foodService.restaurant$;
  readonly categories$ = this.foodService.categories$;
  readonly popularItems$ = this.foodService.popularItems$;
  readonly recommendedItems$ = this.foodService.recommendedItems$;

  searchQuery = '';
  selectedFood: FoodItem | null = null;
  detailsVisible = false;

  constructor(
    private foodService: FoodService,
    private cartService: CartService,
    private messageService: MessageService,
    private router: Router
  ) {}

  onSearchSubmit(): void {
    const q = this.searchQuery.trim();
    this.router.navigate(['/menu'], {
      queryParams: q ? { q } : {},
    });
  }

  goToCategory(category: FoodCategory): void {
    this.router.navigate(['/menu'], {
      queryParams: category.id === 'all' ? {} : { category: category.id },
    });
  }

  openFoodDetails(food: FoodItem): void {
    this.selectedFood = food;
    this.detailsVisible = true;
  }

  onQuickAdd(food: FoodItem): void {
    this.cartService.addItem(food, 1);
    this.showAddedToast(food);
  }

  showAddedToast(food: FoodItem): void {
    this.messageService.add({
      severity: 'success',
      summary: 'Added to Cart',
      detail: `${food.name} added to your order.`,
      life: 2500,
    });
  }

  trackById(_index: number, item: { id: string }): string {
    return item.id;
  }
}
