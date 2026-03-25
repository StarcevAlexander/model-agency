import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModelsService } from '../../../core/services/models';
import { Model } from '../../../core/models/model.interface';

@Component({
  selector: 'app-model-detail',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './model-detail.html',
  styleUrl: './model-detail.scss',
})
export class ModelDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private svc = inject(ModelsService);

  model = signal<Model | null>(null);
  activePhoto = signal(0);
  showContact = signal(false);
  contactForm = { name: '', phone: '', message: '' };
  contactSent = signal(false);

  readonly typeLabels: Record<string, string> = {
    classic: 'Классика', commercial: 'Коммерческая',
    fitness: 'Фитнес', 'plus-size': 'Plus-size', petite: 'Petite',
  };

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.model.set(this.svc.getBySlug(slug) ?? null);
  }

  setPhoto(i: number) { this.activePhoto.set(i); }

  sendContactRequest() {
    // Mock send
    this.contactSent.set(true);
    this.showContact.set(false);
  }
}
