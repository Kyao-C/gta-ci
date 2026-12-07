import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Breadcrumb } from '../../../core/models/site-content';
import { Photo } from '../photo/photo';

@Component({
  imports: [Photo, RouterLink],
  selector: 'app-page-hero',
  templateUrl: './page-hero.html',
})
export class PageHero {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input('');
  readonly image = input.required<string>();
  readonly imageAlt = input('');
  readonly crumbs = input<Breadcrumb[]>([]);
}
