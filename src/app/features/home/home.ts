import { Component, inject, signal, computed, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModelsService } from '../../core/services/models';
import { ModelCard } from '../models/model-card/model-card';
import { Model } from '../../core/models/model.interface';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, FormsModule, ModelCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  private svc = inject(ModelsService);

  readonly vipModels = this.svc.vipModels;
  readonly models = this.svc.models;
  readonly cities = this.svc.cities;

  heroIndex = signal(0);
  private heroTimer: any;

  // Search fields
  filterCity = '';
  filterType = '';
  filterHeight = '';
  filterSearch = '';

  readonly features = [
    { icon: '🌍', title: 'База всей России', desc: 'Более 500 моделей из 20+ городов России. Единый реестр с удобным поиском.' },
    { icon: '🏆', title: 'Выход на Москву и Пекин', desc: 'Продвигаем лучших моделей на ведущие рынки — Москва и международный рынок Азии.' },
    { icon: '🔒', title: 'Безопасность данных', desc: 'Контакты моделей скрыты. Доступ только через агента. Водяные знаки на фото.' },
    { icon: '⚡', title: 'Быстрая модерация', desc: 'Анкеты проверяются в течение 24 часов. Строгий отбор — только лучшие.' },
  ];

  readonly typeLabels: Record<string, string> = {
    classic: 'Классика', commercial: 'Коммерческая',
    fitness: 'Фитнес', 'plus-size': 'Plus-size', petite: 'Petite',
  };

  ngOnInit() {
    this.heroTimer = setInterval(() => {
      this.heroIndex.update(i => (i + 1) % this.vipModels().length);
    }, 4500);
  }

  ngOnDestroy() { clearInterval(this.heroTimer); }

  get heroModel(): Model | undefined { return this.vipModels()[this.heroIndex()]; }

  prevHero() {
    this.heroIndex.update(i => (i - 1 + this.vipModels().length) % this.vipModels().length);
  }
  nextHero() {
    this.heroIndex.update(i => (i + 1) % this.vipModels().length);
  }
  setHero(i: number) { this.heroIndex.set(i); }

  applyFilters() {
    const [min, max] = this.filterHeight === '165-170' ? [165, 170]
      : this.filterHeight === '171-175' ? [171, 175]
      : this.filterHeight === '176-180' ? [176, 180]
      : this.filterHeight === '180+' ? [180, 220]
      : [0, 0];

    this.svc.setFilter({
      city: this.filterCity || undefined,
      type: this.filterType || undefined,
      heightMin: min || undefined,
      heightMax: max || undefined,
      search: this.filterSearch || undefined,
    });
  }

  clearFilters() {
    this.filterCity = '';
    this.filterType = '';
    this.filterHeight = '';
    this.filterSearch = '';
    this.svc.clearFilter();
  }
}
