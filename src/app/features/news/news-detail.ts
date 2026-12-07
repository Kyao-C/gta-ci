import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NEWS_ARTICLES } from '../../core/data/news';
import { Icon } from '../../shared/components/icon/icon';
import { Photo } from '../../shared/components/photo/photo';

const SITE_URL = 'https://gta-ci.com';

@Component({
  imports: [Icon, Photo, RouterLink],
  selector: 'app-news-detail',
  templateUrl: './news-detail.html',
})
export class NewsDetail {
  readonly slug = input.required<string>();

  protected readonly article = computed(() => NEWS_ARTICLES.find((item) => item.slug === this.slug()));
  protected readonly related = computed(() =>
    NEWS_ARTICLES.filter((item) => item.slug !== this.slug()).slice(0, 2),
  );
  protected readonly copied = signal<'idle' | 'done' | 'failed'>('idle');

  private readonly url = computed(() => `${SITE_URL}/actualites/${this.slug()}`);
  protected readonly linkedin = computed(
    () => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(this.url())}`,
  );
  protected readonly whatsapp = computed(
    () => `https://wa.me/?text=${encodeURIComponent(`${this.article()?.title ?? ''} ${this.url()}`)}`,
  );
  protected readonly email = computed(
    () =>
      `mailto:?subject=${encodeURIComponent(this.article()?.title ?? 'Article GTA')}&body=${encodeURIComponent(this.url())}`,
  );

  protected async copyLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.url());
      this.copied.set('done');
    } catch {
      this.copied.set('failed');
    }
  }
}
