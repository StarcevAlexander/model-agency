import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Model } from '../../../core/models/model.interface';

@Component({
  selector: 'app-model-card',
  imports: [RouterLink, CommonModule],
  templateUrl: './model-card.html',
  styleUrl: './model-card.scss',
})
export class ModelCard {
  readonly model = input.required<Model>();
  hovered = signal(false);
  photoIndex = signal(0);

  readonly typeLabels: Record<string, string> = {
    classic: 'Классика', commercial: 'Коммерческая',
    fitness: 'Фитнес', 'plus-size': 'Plus-size', petite: 'Petite',
  };

  onMouseEnter() {
    this.hovered.set(true);
    if (this.model().photos.length > 1) {
      this.photoIndex.set(1);
    }
  }

  onMouseLeave() {
    this.hovered.set(false);
    this.photoIndex.set(0);
  }

  get currentPhoto(): string {
    return this.model().photos[this.photoIndex()] ?? this.model().photos[0];
  }
}
