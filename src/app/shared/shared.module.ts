import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DialogModule } from 'primeng/dialog';
import { FoodDetailsComponent } from '../features/food-details/food-details.component';
import { FoodCardComponent } from './components/food-card/food-card.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { QuantitySelectorComponent } from './components/quantity-selector/quantity-selector.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';

const SHARED_COMPONENTS = [
  NavbarComponent,
  FooterComponent,
  FoodCardComponent,
  QuantitySelectorComponent,
  SearchBarComponent,
  FoodDetailsComponent,
];

@NgModule({
  declarations: [...SHARED_COMPONENTS],
  imports: [CommonModule, RouterModule, FormsModule, DialogModule],
  exports: [CommonModule, FormsModule, ...SHARED_COMPONENTS],
})
export class SharedModule {}
