import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);

  step = signal(1);
  role: 'model' | 'specialist' = 'model';

  // Step 1
  name = '';
  email = '';
  password = '';
  city = '';
  phone = '';

  // Step 2 (model params)
  height = '';
  bust = '';
  waist = '';
  hips = '';
  languages = '';
  type = 'classic';
  about = '';

  error = signal('');
  loading = signal(false);

  readonly cities = [
    'Москва','Санкт-Петербург','Новосибирск','Екатеринбург','Казань',
    'Нижний Новгород','Краснодар','Челябинск','Самара','Ростов-на-Дону',
  ];

  nextStep() {
    if (!this.name || !this.email || !this.password || !this.city) {
      this.error.set('Пожалуйста, заполните обязательные поля');
      return;
    }
    this.error.set('');
    this.step.set(2);
  }

  submit() {
    this.loading.set(true);
    setTimeout(() => {
      this.auth.register({ email: this.email, password: this.password, name: this.name, role: this.role });
      this.loading.set(false);
      this.step.set(3);
    }, 800);
  }
}
