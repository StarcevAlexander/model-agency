import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModelsService } from '../../../core/services/models';
import { ModelCard } from '../model-card/model-card';

@Component({
  selector: 'app-models-list',
  imports: [CommonModule, FormsModule, ModelCard],
  templateUrl: './models-list.html',
  styleUrl: './models-list.scss',
})
export class ModelsList {
  private svc = inject(ModelsService);

  readonly models = this.svc.models;
  readonly cities = this.svc.cities;

  filterCity = '';
  filterType = '';
  filterHeight = '';
  filterSearch = '';
  sortBy = 'default';

  readonly typeLabels: Record<string, string> = {
    classic: 'Классика', commercial: 'Коммерческая',
    fitness: 'Фитнес', 'plus-size': 'Plus-size', petite: 'Petite',
  };

  get sortedModels() {
    const m = [...this.models()];
    if (this.sortBy === 'height-desc') return m.sort((a, b) => b.height - a.height);
    if (this.sortBy === 'height-asc') return m.sort((a, b) => a.height - b.height);
    if (this.sortBy === 'vip') return m.sort((a, b) => (b.isVip ? 1 : 0) - (a.isVip ? 1 : 0));
    return m;
  }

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
