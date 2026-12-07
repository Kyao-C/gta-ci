import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SITE_CONTACT } from '../../../core/data/site-content';
import { Icon } from '../icon/icon';

/** Carte de localisation : recherche d'adresse Google Maps, sans coordonnées GPS inventées. */
@Component({
  imports: [Icon],
  selector: 'app-location-map',
  template: `
    <div class="overflow-hidden rounded-2xl border border-gta-mist bg-gta-gray shadow-sm">
      <iframe
        class="block h-72 w-full border-0 md:h-96"
        title="Carte de localisation de Général Transit Abidjan, Treichville"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        [src]="mapUrl"
      ></iframe>
      <div class="flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-4 text-sm">
        <span class="font-semibold text-gta-dark">{{ contact.address }}</span>
        <a class="link-arrow" [href]="contact.mapsUrl" target="_blank" rel="noopener noreferrer">
          Ouvrir dans Google Maps <app-icon name="external" [size]="16" />
          <span class="sr-only">(ouvre un nouvel onglet)</span>
        </a>
      </div>
    </div>
  `,
})
export class LocationMap {
  protected readonly contact = SITE_CONTACT;
  protected readonly mapUrl: SafeResourceUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(
    SITE_CONTACT.mapsEmbed,
  );
}
