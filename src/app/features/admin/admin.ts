import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ModelsService } from '../../core/services/models';
import { AuthService } from '../../core/services/auth';
import { Model } from '../../core/models/model.interface';

@Component({
  selector: 'app-admin',
  imports: [CommonModule, RouterLink],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {
  private svc = inject(ModelsService);
  private auth = inject(AuthService);

  readonly models = this.svc.allModelsAdmin;
  readonly user = this.auth.user;
  activeTab = signal<'models' | 'pending' | 'stats'>('models');

  readonly typeLabels: Record<string, string> = {
    classic: 'Классика', commercial: 'Коммерческая',
    fitness: 'Фитнес', 'plus-size': 'Plus-size', petite: 'Petite',
  };

  get pendingModels(): Model[] {
    return this.models().filter(m => !m.isApproved);
  }

  approve(id: number) { this.svc.approveModel(id); }
  toggleVip(id: number) { this.svc.toggleVip(id); }

  get stats() {
    const all = this.models();
    return {
      total: all.length,
      approved: all.filter(m => m.isApproved).length,
      pending: all.filter(m => !m.isApproved).length,
      vip: all.filter(m => m.isVip).length,
    };
  }
}
