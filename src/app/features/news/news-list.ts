import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NEWS_ARTICLES, NEWS_CATEGORIES } from '../../core/data/news';
import { PHOTOS } from '../../core/data/photos';
import { Icon } from '../../shared/components/icon/icon';
import { PageHero } from '../../shared/components/page-hero/page-hero';
import { Photo } from '../../shared/components/photo/photo';
import { Reveal } from '../../shared/directives/reveal';

const PAGE_SIZE = 3;

@Component({
  imports: [Icon, PageHero, Photo, Reveal, RouterLink],
  selector: 'app-news-list',
  templateUrl: './news-list.html',
})
export class NewsList {
  protected readonly categories = NEWS_CATEGORIES;
  protected readonly photos = PHOTOS;
  protected readonly crumbs = [{ label: 'Actualités' }];

  protected readonly query = signal('');
  protected readonly category = signal<string | null>(null);
  protected readonly page = signal(1);

  protected readonly filtered = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    return NEWS_ARTICLES.filter(
      (article) =>
        (!category || article.category === category) &&
        (!query || `${article.title} ${article.excerpt}`.toLowerCase().includes(query)),
    );
  });

  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.filtered().length / PAGE_SIZE)));
  protected readonly pages = computed(() => Array.from({ length: this.pageCount() }, (_, i) => i + 1));
  protected readonly visible = computed(() => {
    const start = (Math.min(this.page(), this.pageCount()) - 1) * PAGE_SIZE;
    return this.filtered().slice(start, start + PAGE_SIZE);
  });

  protected search(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.page.set(1);
  }

  protected selectCategory(category: string | null): void {
    this.category.set(category);
    this.page.set(1);
  }

  protected reset(): void {
    this.query.set('');
    this.selectCategory(null);
  }
}
