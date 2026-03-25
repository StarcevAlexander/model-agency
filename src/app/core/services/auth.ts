import { Injectable, signal, computed } from '@angular/core';
import { User } from '../models/model.interface';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(null);

  readonly user = computed(() => this.currentUser());
  readonly isLoggedIn = computed(() => !!this.currentUser());
  readonly isAdmin = computed(() => this.currentUser()?.role === 'admin');

  login(email: string, password: string): boolean {
    // Mock authentication
    if (email === 'admin@lumina.ru' && password === 'admin') {
      this.currentUser.set({ id: 1, email, role: 'admin', name: 'Администратор' });
      return true;
    }
    if (email === 'model@lumina.ru' && password === 'model') {
      this.currentUser.set({ id: 2, email, role: 'model', name: 'Модель', modelId: 1 });
      return true;
    }
    return false;
  }

  logout() { this.currentUser.set(null); }

  register(data: { email: string; password: string; name: string; role: 'model' | 'specialist' }) {
    this.currentUser.set({ id: Date.now(), email: data.email, role: data.role, name: data.name });
    return true;
  }
}
