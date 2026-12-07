import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE_CONTACT, SERVICE_DETAILS } from '../../core/data/site-content';
import { Icon } from '../../shared/components/icon/icon';

@Component({
  imports: [Icon, RouterLink, RouterLinkActive],
  selector: 'app-site-header',
  styleUrl: './site-header.scss',
  templateUrl: './site-header.html',
})
export class SiteHeader {
  protected readonly contact = SITE_CONTACT;
  protected readonly services = SERVICE_DETAILS;
  protected readonly isMenuOpen = signal(false);
  protected readonly scrolled = signal(false);

  @HostListener('window:scroll')
  protected onScroll(): void {
    const offset = window.scrollY;
    if (offset > 60) {
      this.scrolled.set(true);
    } else if (offset < 10) {
      this.scrolled.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }
}
