import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceCardData } from '../../../core/models/site-content';
import { Icon } from '../icon/icon';
import { Photo } from '../photo/photo';

@Component({
  imports: [Icon, Photo, RouterLink],
  selector: 'app-service-card',
  styleUrl: './service-card.scss',
  templateUrl: './service-card.html',
})
export class ServiceCard {
  readonly service = input.required<ServiceCardData>();
}
