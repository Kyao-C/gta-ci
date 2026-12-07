import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../core/data/photos';
import { VALUES } from '../../core/data/site-content';
import { CtaSection } from '../../shared/components/cta-section/cta-section';
import { Icon } from '../../shared/components/icon/icon';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { Photo } from '../../shared/components/photo/photo';
import { SectionHeader } from '../../shared/components/section-header/section-header';
import { Reveal } from '../../shared/directives/reveal';

@Component({
  imports: [CtaSection, Icon, PageHero, Photo, Reveal, RouterLink, SectionHeader],
  selector: 'app-about',
  templateUrl: './about.html',
})
export class About {
  protected readonly photos = PHOTOS;
  protected readonly values = VALUES;
  protected readonly crumbs = [{ label: 'À propos' }];

  protected readonly expertise = [
    'Transit et transport aérien, maritime, routier et ferroviaire',
    'Formalités douanières à l’importation et à l’exportation',
    'Coordination logistique et affrètement',
    'Accompagnement des entreprises dans leurs opérations de commerce international',
  ];

  protected readonly objectives = [
    'Conquérir de nouveaux marchés',
    'Améliorer en continu la qualité de nos activités',
    'Renforcer la compétence et la motivation de nos collaborateurs',
    'Renforcer le contrôle du respect des procédures',
    'Prévenir la corruption sous toutes ses formes',
    'Protéger notre réputation et celle de nos partenaires commerciaux',
  ];
}
