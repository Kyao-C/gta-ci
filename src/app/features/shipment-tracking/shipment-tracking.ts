import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { PHOTOS } from '../../core/data/photos';
import { SITE_CONTACT } from '../../core/data/site-content';
import { ShipmentStatus } from '../../core/models/requests';
import { ShipmentTrackingService } from '../../core/services/shipment-tracking.service';
import { Icon } from '../../shared/components/icon/icon';
import { PageHero } from '../../shared/components/page-hero/page-hero';

@Component({
  imports: [Icon, PageHero, ReactiveFormsModule],
  selector: 'app-shipment-tracking',
  templateUrl: './shipment-tracking.html',
})
export class ShipmentTracking {
  private readonly tracking = inject(ShipmentTrackingService);

  protected readonly contact = SITE_CONTACT;
  protected readonly photos = PHOTOS;
  protected readonly crumbs = [{ label: 'Suivre mon expédition' }];

  protected readonly reference = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(4), Validators.pattern(/^[A-Za-z0-9/_-]+$/)],
  });
  protected readonly loading = signal(false);
  protected readonly message = signal('');
  protected readonly result = signal<ShipmentStatus | null>(null);

  protected submit(): void {
    if (this.reference.invalid) {
      this.reference.markAsTouched();
      return;
    }

    this.loading.set(true);
    this.message.set('');
    this.result.set(null);
    this.tracking.track(this.reference.value.trim()).subscribe({
      next: (status) => {
        this.result.set(status);
        this.loading.set(false);
      },
      error: (error: unknown) => {
        this.message.set(error instanceof Error ? error.message : 'Le suivi est momentanément indisponible.');
        this.loading.set(false);
      },
    });
  }
}
