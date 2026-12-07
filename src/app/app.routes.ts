import { ResolveFn, Routes } from '@angular/router';
import { NEWS_ARTICLES } from './core/data/news';

const suffix = 'Général Transit Abidjan';
const articleTitle: ResolveFn<string> = (route) => {
  const article = NEWS_ARTICLES.find((item) => item.slug === route.paramMap.get('slug'));
  return `${article?.title ?? 'Article introuvable'} | ${suffix}`;
};

export const routes: Routes = [
  {
    path: '',
    title: `${suffix} | Transit, dédouanement et transport international`,
    data: {
      description:
        'Commissionnaire en douane agréé, GTA accompagne vos opérations d’import, d’export, de dédouanement et de transport depuis Abidjan.',
    },
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'a-propos',
    title: `À propos | ${suffix}`,
    data: { description: 'Histoire, mission, vision, valeurs et mot du Directeur Général de Général Transit Abidjan, créée en 2016.' },
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'services',
    title: `Nos services | ${suffix}`,
    data: { description: 'Transit, dédouanement, transport maritime, aérien, routier et ferroviaire, logistique et affrètement.' },
    loadComponent: () => import('./features/services/services').then((m) => m.Services),
  },
  {
    path: 'moyens-logistiques',
    title: `Nos moyens logistiques | ${suffix}`,
    data: { description: 'Moyens humains, réseau de partenaires et capacités opérationnelles de Général Transit Abidjan.' },
    loadComponent: () => import('./features/logistics/logistics').then((m) => m.Logistics),
  },
  {
    path: 'engagements',
    title: `Nos engagements qualité et anti-corruption | ${suffix}`,
    data: { description: 'Politique qualité et anti-corruption de GTA : rigueur, conformité, sécurité et éthique professionnelle.' },
    loadComponent: () => import('./features/commitments/commitments').then((m) => m.Commitments),
  },
  {
    path: 'actualites',
    title: `Actualités | ${suffix}`,
    data: { description: 'Publications et conseils autour du transit, du transport et de la logistique (exemples de démonstration).' },
    loadComponent: () => import('./features/news/news-list').then((m) => m.NewsList),
  },
  {
    path: 'actualites/:slug',
    title: articleTitle,
    data: { description: 'Article d’exemple de démonstration publié sur le site de Général Transit Abidjan.' },
    loadComponent: () => import('./features/news/news-detail').then((m) => m.NewsDetail),
  },
  {
    path: 'contact',
    title: `Contact | ${suffix}`,
    data: { description: 'Contactez Général Transit Abidjan à Treichville : adresse, téléphone, e-mail, horaires et formulaire.' },
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: 'devis',
    title: `Demander un devis | ${suffix}`,
    data: { description: 'Demandez une cotation pour vos opérations de transit, de transport ou d’affrètement en quelques étapes.' },
    loadComponent: () => import('./features/quotation/quotation').then((m) => m.Quotation),
  },
  {
    path: 'suivi',
    title: `Suivre mon expédition | ${suffix}`,
    data: { description: 'Accès au futur portail client de suivi des expéditions de Général Transit Abidjan.' },
    loadComponent: () => import('./features/shipment-tracking/shipment-tracking').then((m) => m.ShipmentTracking),
  },
  {
    path: 'mentions-legales',
    title: `Mentions légales | ${suffix}`,
    data: { description: 'Mentions légales du site de Général Transit Abidjan.' },
    loadComponent: () => import('./features/legal/legal-notice').then((m) => m.LegalNotice),
  },
  {
    path: 'confidentialite',
    title: `Politique de confidentialité | ${suffix}`,
    data: { description: 'Politique de confidentialité du site de Général Transit Abidjan.' },
    loadComponent: () => import('./features/legal/privacy').then((m) => m.Privacy),
  },
  {
    path: '**',
    title: `Page introuvable | ${suffix}`,
    data: { description: 'La page demandée est introuvable.' },
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
