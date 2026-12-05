# Hamro Restro — Mobile-First Restaurant Online Ordering PWA

A modern, mobile-first **Restaurant Online Ordering Progressive Web Application (PWA)** built with **Angular 15**, **PrimeNG**, and **Tailwind CSS**. Designed to deliver a native food-ordering app experience with a Nepali & International menu, persistent cart, and Nepali Rupee (`Rs.`) checkout supporting Cash on Delivery, Pay at Restaurant, eSewa, and Khalti (demo mode).

## Live Demo
- **Live URL:** `https://hamro-restro.vercel.app` *(Update with your deployed Vercel/Netlify URL)*
- **Repository:** https://github.com/Akash1o/Hamro-Restro

---

## Key Features
- **Home Landing Page:** Hero section with food photography, quick search, category shortcuts, popular dishes, chef's recommendations, promotional banner, and restaurant details.
- **Interactive Menu:** Nepali Specials (*Thakali Khana Set*, *C-Momo*, *Chicken Sekuwa*) alongside International dishes (*Burgers*, *Pizza*, *Pasta*, *Ramen*, *Drinks*, *Desserts*) with sticky category filters, live search, price sorting, and an empty-search state.
- **Food Details Modal:** PrimeNG dialog with dish photo, prep time, calories, customizable add-ons with real-time price calculation, and quantity selector.
- **Persistent Shopping Cart:** Add, update quantities, remove/clear items, toggle Delivery (`Rs. 100`) vs. Pickup (`Free`), automatic `13% VAT` calculation, sticky mobile checkout bar, and `LocalStorage` persistence across browser refreshes.
- **Checkout & Validation:** Angular Reactive Forms with field-level validation, dynamic delivery address requirement based on Delivery/Pickup selection, and payment options (**Cash on Delivery**, **Pay at Restaurant**, **eSewa**, **Khalti** in demo mode).
- **Order Confirmation:** Unique order reference (`HR-YYYY-XXXX`), live order progress stepper, itemized receipt, and `LocalStorage` persistence so refreshing preserves the confirmation page.
- **Progressive Web App (PWA):** Configured with `@angular/service-worker`, `ngsw-config.json`, `manifest.webmanifest`, and app icons for installability and static asset caching.

---

## Architecture & Tech Stack
- **Framework:** Angular 15 (`15.2.x`) with lazy-loaded feature modules (`Home`, `Menu`, `Cart`, `Checkout`, `OrderConfirmation`)
- **Language:** TypeScript (`4.9.x`)
- **UI Library:** PrimeNG (`15.4.x`) & PrimeIcons
- **Styling:** Tailwind CSS (`3.4.x`) + SCSS
- **State Management:** RxJS (`BehaviorSubject`, `combineLatest`, `shareReplay`)
- **Persistence:** Browser `LocalStorage` (no backend required)
- **Hosting Ready:** Configured for Vercel ([vercel.json](vercel.json)) and Netlify ([src/_redirects](src/_redirects))

### Project Structure
```text
src/
  app/
    core/services/         # FoodService, CartService, OrderService
    shared/components/     # Navbar (with mobile bottom tab bar), Footer, FoodCard, SearchBar, QuantitySelector
    features/              # Lazy-loaded Home, Menu, FoodDetails, Cart, Checkout, OrderConfirmation
    models/                # TypeScript interfaces (FoodItem, CartItem, Order)
  assets/
    data/menu.json         # Mock restaurant & Nepali/International menu data
    icons/                 # PWA app icons
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
# Open http://localhost:4200
```

## Production Build

```bash
# Build production bundle + PWA Service Worker
npm run build
# Output: dist/hamro-restro/
```

---

## Screenshots
- *Home Page (Mobile & Desktop)* — Add screenshot
- *Menu & Food Details Modal* — Add screenshot
- *Cart, Checkout & Order Confirmation* — Add screenshot
