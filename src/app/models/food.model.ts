export interface FoodCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface CustomizationOption {
  id: string;
  name: string;
  priceDelta: number;
}

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  isPopular: boolean;
  isRecommended: boolean;
  prepTimeMinutes: number;
  calories?: number;
  customizations?: CustomizationOption[];
}

export interface RestaurantInfo {
  name: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  deliveryFee: number;
  taxRate: number;
  estimatedDeliveryMinutes: string;
  estimatedPickupMinutes: string;
}
