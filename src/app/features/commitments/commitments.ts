import { Component } from '@angular/core';
import { PHOTOS } from '../../core/data/photos';
import { QUALITY_PILLARS, SITE_CONTACT } from '../../core/data/site-content';
import { CtaSection } from '../../shared/components/cta-section/cta-section';
import { Icon } from '../../shared/components/icon/icon';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { SectionHeader } from '../../shared/components/section-header/section-header';
import { Reveal } from '../../shared/directives/reveal';

@Component({
  imports: [CtaSection, Icon, PageHero, Reveal, SectionHeader],
  selector: 'app-commitments',
  templateUrl: './commitments.html',
})
export class Commitments {
  protected readonly contact = SITE_CONTACT;
  protected readonly photos = PHOTOS;
  protected readonly pillars = QUALITY_PILLARS;
  protected readonly crumbs = [{ label: 'Nos engagements' }];

  protected readonly objectives = [
    'Conquérir de nouveaux marchés',
    'Améliorer en continu la qualité de nos activités',
    'Renforcer la compétence et la motivation de nos collaborateurs',
    'Renforcer le contrôle sur le respect des procédures',
    'Prévenir la corruption sous toutes ses formes, y compris les pots-de-vin, les abus de pouvoir et le favoritisme',
    'Protéger notre réputation et celle de nos partenaires commerciaux',
  ];

  protected readonly axes = [
    'Assurer l’écoute client et la détection des besoins et demandes non explicites',
    'Accorder de l’importance aux procédures mises en place',
    'Garantir une communication interne et externe',
    'Respecter strictement les lois et règlements nationaux et internationaux contre la corruption',
    'Appliquer la tolérance zéro : toute forme de corruption, directe ou indirecte, active ou passive, est strictement interdite',
  ];
}
