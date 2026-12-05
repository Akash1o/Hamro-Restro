import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit, OnDestroy {
  readonly itemCount$ = this.cartService.itemCount$;
  mobileMenuOpen = false;
  badgeBump = false;

  private previousCount = 0;
  private bumpTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly destroy$ = new Subject<void>();

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.itemCount$.pipe(takeUntil(this.destroy$)).subscribe((count) => {
      if (count > this.previousCount && this.previousCount >= 0) {
        this.triggerBump();
      }
      this.previousCount = count;
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    if (this.bumpTimer) {
      clearTimeout(this.bumpTimer);
    }
  }

  get showFloatingCart(): boolean {
    const url = this.router.url;
    return !url.startsWith('/cart') && !url.startsWith('/checkout');
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  private triggerBump(): void {
    this.badgeBump = false;
    setTimeout(() => {
      this.badgeBump = true;
      if (this.bumpTimer) {
        clearTimeout(this.bumpTimer);
      }
      this.bumpTimer = setTimeout(() => {
        this.badgeBump = false;
      }, 300);
    }, 10);
  }
}
