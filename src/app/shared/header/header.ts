import { Component, signal, inject, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth';
import { ModelsService } from '../../core/services/models';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private auth = inject(AuthService);
  private modelsService = inject(ModelsService);

  scrolled = signal(false);
  menuOpen = signal(false);
  selectedCity = signal('');

  readonly user = this.auth.user;
  readonly isAdmin = this.auth.isAdmin;
  readonly isLoggedIn = this.auth.isLoggedIn;
  readonly cities = this.modelsService.cities;

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 60); }

  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu() { this.menuOpen.set(false); }

  onCityChange(city: string) {
    this.selectedCity.set(city);
    this.modelsService.updateFilter({ city: city || undefined });
  }

  logout() { this.auth.logout(); this.closeMenu(); }
}
