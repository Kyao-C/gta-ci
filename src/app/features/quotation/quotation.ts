import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../core/data/photos';
import { SITE_CONTACT } from '../../core/data/site-content';
import { QUOTE_SERVICES, QuoteRequest, QuoteService } from '../../core/models/requests';
import { InquiryService } from '../../core/services/inquiry.service';
import { buildMailto } from '../../core/utils/mailto';
import { Icon } from '../../shared/components/icon/icon';
import { PageHero } from '../../shared/components/page-hero/page-hero';

type Status = 'idle' | 'sending' | 'success' | 'error';

const STEPS = [
  'Demandeur',
  'Prestation',
  'Marchandise',
  'Transport',
  'Compléments',
  'Récapitulatif',
] as const;

const CONTAINERS = ['Non applicable', 'Conteneur 20 pieds', 'Conteneur 40 pieds', 'Conteneur 40 pieds High Cube', 'Autre'];

@Component({
  imports: [Icon, PageHero, ReactiveFormsModule, RouterLink],
  selector: 'app-quotation',
  templateUrl: './quotation.html',
})
export class Quotation {
  private readonly builder = inject(FormBuilder).nonNullable;
  private readonly inquiries = inject(InquiryService);

  /** Pré-sélection depuis la page Services (?service=...). */
  readonly service = input<string>();

  protected readonly contact = SITE_CONTACT;
  protected readonly photos = PHOTOS;
  protected readonly steps = STEPS;
  protected readonly services = QUOTE_SERVICES;
  protected readonly containers = CONTAINERS;
  protected readonly crumbs = [{ label: 'Demander un devis' }];

  protected readonly step = signal(0);
  protected readonly status = signal<Status>('idle');
  protected readonly errorMessage = signal('');
  protected readonly progress = computed(() => ((this.step() + 1) / STEPS.length) * 100);

  protected readonly form = this.builder.group({
    applicant: this.builder.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      company: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[+()\d\s.-]{6,20}$/)]],
    }),
    service: this.builder.group({
      type: ['' as QuoteService | '', Validators.required],
    }),
    cargo: this.builder.group({
      nature: ['', [Validators.required, Validators.minLength(3)]],
      weightKg: [null as number | null, [Validators.required, Validators.min(0.01)]],
      volumeM3: [null as number | null, [Validators.min(0)]],
      packages: [null as number | null, [Validators.required, Validators.min(1)]],
      containerType: [CONTAINERS[0]],
    }),
    route: this.builder.group({
      originCountry: ['', Validators.required],
      originPlace: ['', Validators.required],
      destinationCountry: ['', Validators.required],
      destinationPlace: ['', Validators.required],
      expectedDate: [''],
    }),
    extra: this.builder.group({
      notes: [''],
    }),
  });

  constructor() {
    effect(() => {
      const preset = this.service();
      if (preset && (QUOTE_SERVICES as readonly string[]).includes(preset)) {
        this.form.controls.service.controls.type.setValue(preset as QuoteService);
      }
    });
  }

  private get groups() {
    const c = this.form.controls;
    return [c.applicant, c.service, c.cargo, c.route, c.extra];
  }

  protected invalid(path: string): boolean {
    const control = this.form.get(path);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  protected next(): void {
    const group = this.groups[this.step()];
    if (group.invalid) {
      group.markAllAsTouched();
      return;
    }
    this.step.update((value) => Math.min(value + 1, STEPS.length - 1));
  }

  protected previous(): void {
    this.step.update((value) => Math.max(value - 1, 0));
  }

  protected goTo(index: number): void {
    if (index < this.step()) {
      this.step.set(index);
    }
  }

  protected payload(): QuoteRequest {
    const v = this.form.getRawValue();
    return {
      applicant: v.applicant,
      service: (v.service.type || 'Autre') as QuoteService,
      cargo: v.cargo,
      route: v.route,
      notes: v.extra.notes,
    };
  }

  protected mailto(): string {
    const q = this.payload();
    return buildMailto(`[Site GTA] Demande de devis – ${q.service}`, [
      `Demandeur : ${q.applicant.fullName} (${q.applicant.company})`,
      `E-mail : ${q.applicant.email} – Téléphone : ${q.applicant.phone}`,
      `Prestation : ${q.service}`,
      `Marchandise : ${q.cargo.nature}`,
      `Poids : ${q.cargo.weightKg} kg – Volume : ${q.cargo.volumeM3 ?? 'n/c'} m³ – Colis : ${q.cargo.packages}`,
      `Conteneur : ${q.cargo.containerType}`,
      `Origine : ${q.route.originPlace}, ${q.route.originCountry}`,
      `Destination : ${q.route.destinationPlace}, ${q.route.destinationCountry}`,
      `Date prévisionnelle : ${q.route.expectedDate || 'n/c'}`,
      '',
      q.notes,
    ]);
  }

  protected submit(): void {
    if (this.step() < STEPS.length - 1) {
      this.next();
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');
    this.inquiries.submitQuote(this.payload()).subscribe({
      next: () => this.status.set('success'),
      error: (error: unknown) => {
        this.errorMessage.set(error instanceof Error ? error.message : 'Une erreur est survenue.');
        this.status.set('error');
      },
    });
  }
}
