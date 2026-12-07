import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PHOTOS } from '../../core/data/photos';
import { SITE_CONTACT } from '../../core/data/site-content';
import { ContactRequest, REQUEST_TYPES } from '../../core/models/requests';
import { InquiryService } from '../../core/services/inquiry.service';
import { buildMailto } from '../../core/utils/mailto';
import { Icon } from '../../shared/components/icon/icon';
import { LocationMap } from '../../shared/components/location-map/location-map';
import { PageHero } from '../../shared/components/page-hero/page-hero';

type Status = 'idle' | 'sending' | 'success' | 'error';

@Component({
  imports: [Icon, LocationMap, PageHero, ReactiveFormsModule],
  selector: 'app-contact',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly inquiries = inject(InquiryService);

  protected readonly contact = SITE_CONTACT;
  protected readonly photos = PHOTOS;
  protected readonly requestTypes = REQUEST_TYPES;
  protected readonly crumbs = [{ label: 'Contact' }];

  protected readonly status = signal<Status>('idle');
  protected readonly errorMessage = signal('');

  protected readonly form = inject(FormBuilder).nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.pattern(/^[+()\d\s.-]{6,20}$/)]],
    subject: ['', [Validators.required, Validators.minLength(3)]],
    requestType: [REQUEST_TYPES[0] as ContactRequest['requestType'], Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected invalid(name: keyof ContactRequest): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  protected mailto(): string {
    const value = this.form.getRawValue();
    return buildMailto(`[Site GTA] ${value.subject || value.requestType}`, [
      `Nom : ${value.fullName}`,
      `Entreprise : ${value.company}`,
      `E-mail : ${value.email}`,
      `Téléphone : ${value.phone}`,
      `Type de demande : ${value.requestType}`,
      '',
      value.message,
    ]);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');
    this.inquiries.submitContact(this.form.getRawValue()).subscribe({
      next: () => {
        this.status.set('success');
        this.form.reset();
      },
      error: (error: unknown) => {
        this.errorMessage.set(error instanceof Error ? error.message : 'Une erreur est survenue.');
        this.status.set('error');
      },
    });
  }
}
