import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ModelsService } from '../../core/services/models';

@Component({
  selector: 'app-specialists',
  imports: [CommonModule, RouterLink],
  templateUrl: './specialists.html',
  styleUrl: './specialists.scss',
})
export class Specialists {
  private svc = inject(ModelsService);
  readonly specialists = this.svc.specialists;
  filterRole = signal('');

  readonly roleLabels: Record<string, string> = {
    photographer: 'Фотограф',
    makeup: 'Визажист',
    stylist: 'Стилист',
  };

  readonly roleIcons: Record<string, string> = {
    photographer: '📷',
    makeup: '💄',
    stylist: '👗',
  };

  get filtered() {
    const r = this.filterRole();
    return r ? this.specialists().filter(s => s.role === r) : this.specialists();
  }

  setRole(role: string) { this.filterRole.set(role); }
}
