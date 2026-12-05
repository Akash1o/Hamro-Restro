import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import { FoodCategory, FoodItem, RestaurantInfo } from '../../models/food.model';

interface MenuDataResponse {
  restaurant: RestaurantInfo;
  categories: FoodCategory[];
  items: FoodItem[];
}

@Injectable({
  providedIn: 'root',
})
export class FoodService {
  private readonly dataUrl = 'assets/data/menu.json';

  private readonly menuData$: Observable<MenuDataResponse> = this.http
    .get<MenuDataResponse>(this.dataUrl)
    .pipe(shareReplay(1));

  readonly restaurant$: Observable<RestaurantInfo> = this.menuData$.pipe(
    map((data) => data.restaurant)
  );

  readonly categories$: Observable<FoodCategory[]> = this.menuData$.pipe(
    map((data) => data.categories)
  );

  readonly items$: Observable<FoodItem[]> = this.menuData$.pipe(
    map((data) => data.items)
  );

  readonly popularItems$: Observable<FoodItem[]> = this.items$.pipe(
    map((items) => items.filter((item) => item.isPopular))
  );

  readonly recommendedItems$: Observable<FoodItem[]> = this.items$.pipe(
    map((items) => items.filter((item) => item.isRecommended))
  );

  constructor(private http: HttpClient) {}

  getItemById(id: string): Observable<FoodItem | undefined> {
    return this.items$.pipe(
      map((items) => items.find((item) => item.id === id))
    );
  }
}
