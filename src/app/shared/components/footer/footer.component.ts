import { Component } from '@angular/core';
import { FoodService } from '../../../core/services/food.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly restaurant$ = this.foodService.restaurant$;
  readonly currentYear = new Date().getFullYear();

  constructor(private foodService: FoodService) {}
}
