import { Component } from '@angular/core';
import { PHOTOS } from '../../core/data/photos';
import { SITE_CONTACT } from '../../core/data/site-content';
import { PageHero } from '../../shared/components/page-hero/page-hero';

@Component({
  imports: [PageHero],
  selector: 'app-privacy',
  templateUrl: './privacy.html',
})
export class Privacy {
  protected readonly contact = SITE_CONTACT;
  protected readonly photos = PHOTOS;
  protected readonly crumbs = [{ label: 'Politique de confidentialité' }];
}
