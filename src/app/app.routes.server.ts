import { RenderMode, ServerRoute } from '@angular/ssr';
import { NEWS_ARTICLES } from './core/data/news';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'actualites/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => NEWS_ARTICLES.map((article) => ({ slug: article.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
