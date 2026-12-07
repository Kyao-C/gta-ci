import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  INTERVENTION_AREAS,
  LOGISTICS_GALLERY,
  PARTNERS,
  QUALITY_PILLARS,
  SERVICE_CARDS,
  SITE_CONTACT,
  TRANSPORT_MODES,
  WHY_GTA,
} from '../../core/data/site-content';
import { PHOTOS } from '../../core/data/photos';
import { CtaSection } from '../../shared/components/cta-section/cta-section';
import { Gallery } from '../../shared/components/gallery/gallery';
import { Icon } from '../../shared/components/icon/icon';
import { LocationMap } from '../../shared/components/location-map/location-map';
import { Photo } from '../../shared/components/photo/photo';
import { SectionHeader } from '../../shared/components/section-header/section-header';
import { ServiceCard } from '../../shared/components/service-card/service-card';
import { Reveal } from '../../shared/directives/reveal';

@Component({
  imports: [CtaSection, Gallery, Icon, LocationMap, Photo, Reveal, RouterLink, SectionHeader, ServiceCard],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  protected readonly areas = INTERVENTION_AREAS;
  protected readonly contact = SITE_CONTACT;
  protected readonly gallery = LOGISTICS_GALLERY.slice(0, 6);
  protected readonly modes = TRANSPORT_MODES;
  protected readonly partners = PARTNERS;
  protected readonly partnerSlots = [1, 2, 3, 4, 5, 6];
  protected readonly photos = PHOTOS;
  protected readonly pillars = QUALITY_PILLARS;
  protected readonly services = SERVICE_CARDS;
  protected readonly why = WHY_GTA;

  protected readonly trust = [
    { icon: 'clock', label: 'Entreprise créée en 2016' },
    { icon: 'shield', label: 'Commissionnaire en douane agréé' },
    { icon: 'swap', label: 'Transit maritime, aérien, routier et ferroviaire' },
    { icon: 'map-pin', label: 'Présence opérationnelle sur les zones couvertes par GTA' },
  ] as const;
}
