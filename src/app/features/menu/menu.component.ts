import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MessageService } from 'primeng/api';
import { BehaviorSubject, Observable, combineLatest, map } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { FoodService } from '../../core/services/food.service';
import { FoodItem } from '../../models/food.model';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
})
export class MenuComponent implements OnInit {
  readonly categories$ = this.foodService.categories$;

  private readonly selectedCategorySubject = new BehaviorSubject<string>('all');
  private readonly searchQuerySubject = new BehaviorSubject<string>('');
  private readonly sortBySubject = new BehaviorSubject<'featured' | 'price-asc' | 'price-desc'>('featured');

  selectedCategory = 'all';
  searchQuery = '';
  sortBy: 'featured' | 'price-asc' | 'price-desc' = 'featured';

  selectedFood: FoodItem | null = null;
  detailsVisible = false;

  readonly filteredItems$: Observable<FoodItem[]> = combineLatest([
    this.foodService.items$,
    this.selectedCategorySubject,
    this.searchQuerySubject,
    this.sortBySubject,
  ]).pipe(
    map(([items, category, query, sortBy]) => {
      const normalizedQuery = query.trim().toLowerCase();
      const filtered = items.filter((item) => {
        const matchesCategory =
          category === 'all' || item.categoryId === category;
        const matchesSearch =
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.description.toLowerCase().includes(normalizedQuery);
        return matchesCategory && matchesSearch;
      });

      if (sortBy === 'price-asc') {
        return [...filtered].sort((a, b) => a.price - b.price);
      }
      if (sortBy === 'price-desc') {
        return [...filtered].sort((a, b) => b.price - a.price);
      }
      return filtered;
    })
  );

  constructor(
    private foodService: FoodService,
    private cartService: CartService,
    private messageService: MessageService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['category']) {
        this.selectCategory(params['category']);
      }
      if (params['q']) {
        this.onSearchChange(params['q']);
      }
    });
  }

  selectCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
    this.selectedCategorySubject.next(categoryId);
  }

  onSearchChange(query: string): void {
    this.searchQuery = query;
    this.searchQuerySubject.next(query);
  }

  onSortChange(sort: 'featured' | 'price-asc' | 'price-desc'): void {
    this.sortBy = sort;
    this.sortBySubject.next(sort);
  }

  resetFilters(): void {
    this.selectCategory('all');
    this.onSearchChange('');
    this.onSortChange('featured');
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
