import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../core/data/photos';
import { SERVICE_DETAILS } from '../../core/data/site-content';
import { CtaSection } from '../../shared/components/cta-section/cta-section';
import { Icon } from '../../shared/components/icon/icon';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { Photo } from '../../shared/components/photo/photo';
import { Reveal } from '../../shared/directives/reveal';

@Component({
  imports: [CtaSection, Icon, PageHero, Photo, Reveal, RouterLink],
  selector: 'app-services',
  styleUrl: './services.scss',
  templateUrl: './services.html',
})
export class Services {
  protected readonly photos = PHOTOS;
  protected readonly services = SERVICE_DETAILS;
  protected readonly crumbs = [{ label: 'Nos services' }];
}
