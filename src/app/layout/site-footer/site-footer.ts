import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONTACT, SERVICE_DETAILS } from '../../core/data/site-content';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  imports: [Icon, RouterLink],
  selector: 'app-site-footer',
  styleUrl: './site-footer.scss',
  templateUrl: './site-footer.html',
})
export class SiteFooter {
  protected readonly contact = SITE_CONTACT;
  protected readonly services = SERVICE_DETAILS.slice(0, 6);
  protected readonly year = new Date().getFullYear();
}
