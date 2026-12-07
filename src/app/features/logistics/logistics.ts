import { Component } from '@angular/core';
import { PHOTOS } from '../../core/data/photos';
import { LOGISTICS_GALLERY, SITE_CONTACT } from '../../core/data/site-content';
import { Feature } from '../../core/models/site-content';
import { CtaSection } from '../../shared/components/cta-section/cta-section';
import { Gallery } from '../../shared/components/gallery/gallery';
import { Icon } from '../../shared/components/icon/icon';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { SectionHeader } from '../../shared/components/section-header/section-header';
import { Reveal } from '../../shared/directives/reveal';

@Component({
  imports: [CtaSection, Gallery, Icon, PageHero, Reveal, SectionHeader],
  selector: 'app-logistics',
  templateUrl: './logistics.html',
})
export class Logistics {
  protected readonly contact = SITE_CONTACT;
  protected readonly gallery = LOGISTICS_GALLERY;
  protected readonly photos = PHOTOS;
  protected readonly crumbs = [{ label: 'Nos moyens logistiques' }];

  protected readonly own: Feature[] = [
    { icon: 'users', title: 'Moyens humains', text: 'Une équipe dirigée par des professionnels expérimentés du transit, de la logistique et du commerce international.' },
    { icon: 'warehouse', title: 'Infrastructures', text: 'Un bureau à Abidjan-Treichville, point d’accueil de vos demandes et de coordination de vos dossiers.' },
  ];

  protected readonly partners: Feature[] = [
    { icon: 'globe', title: 'Réseau de partenaires', text: 'Des relais mobilisés selon vos besoins pour les transports maritime, aérien, routier et ferroviaire.' },
    { icon: 'truck', title: 'Moyens de transport', text: 'Les moyens de transport et de manutention sont assurés par les partenaires intervenant sur chaque opération.' },
  ];

  protected readonly capacities = [
    'Transit et transport maritime, aérien, routier et ferroviaire',
    'Formalités douanières à l’importation et à l’exportation',
    'Coordination des opérations jusqu’à l’acheminement',
    'Affrètement selon les besoins spécifiques',
  ];
}
