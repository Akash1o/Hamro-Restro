import { CustomizationOption, FoodItem } from './food.model';

export interface CartItem {
  cartItemId: string;
  food: FoodItem;
  quantity: number;
  selectedCustomizations: CustomizationOption[];
  unitTotal: number;
  lineTotal: number;
}

export interface CartSummary {
  subtotal: number;
  deliveryFee: number;
  tax: number;
  total: number;
  itemCount: number;
}
