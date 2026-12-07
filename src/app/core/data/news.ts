import { NewsArticle } from '../models/site-content';
import { PHOTOS } from './photos';

export const NEWS_AUTHOR = 'Rédaction (exemple de démonstration)';

/** Contenus fictifs servant uniquement à démontrer la page Actualités. */
export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'preparer-un-dossier-import',
    title: 'Bien préparer son dossier d’importation',
    category: 'Conseils pratiques',
    excerpt: 'Les éléments à réunir en amont pour faciliter l’organisation d’une opération d’importation.',
    paragraphs: [
      'Une préparation en amont permet de mieux coordonner les étapes d’une opération d’importation.',
      'La nature de la marchandise, les documents commerciaux et les informations de transport sont des éléments utiles pour étudier un dossier.',
      'Les exigences varient selon les marchandises et la réglementation en vigueur : rapprochez-vous de votre interlocuteur pour examiner votre situation.',
    ],
    image: PHOTOS.port,
    imageAlt: 'Conteneurs empilés dans un port',
    author: NEWS_AUTHOR,
  },
  {
    slug: 'choisir-son-mode-de-transport',
    title: 'Choisir un mode de transport adapté à son opération',
    category: 'Transport',
    excerpt: 'Quelques repères pour échanger sur les besoins et les options de transport international.',
    paragraphs: [
      'Le choix d’un mode de transport dépend de la nature des marchandises, de leur volume, de leur origine et de leur destination.',
      'Les transports maritime, aérien, routier et ferroviaire répondent à des contextes différents.',
      'Une analyse du besoin permet de définir les options à étudier avec les équipes concernées.',
    ],
    image: PHOTOS.ship,
    imageAlt: 'Porte-conteneurs en mer',
    author: NEWS_AUTHOR,
  },
  {
    slug: 'coordination-logistique',
    title: 'Pourquoi la coordination compte dans une opération logistique',
    category: 'Logistique',
    excerpt: 'Clarifier les informations de départ et d’arrivée facilite le suivi des opérations.',
    paragraphs: [
      'Une opération de commerce international implique plusieurs étapes et intervenants.',
      'Clarifier les informations relatives à la marchandise, au départ et à l’arrivée facilite les échanges.',
      'Chaque opération est étudiée selon les éléments communiqués et les procédures applicables.',
    ],
    image: PHOTOS.warehouse,
    imageAlt: 'Entrepôt logistique',
    author: NEWS_AUTHOR,
  },
  {
    slug: 'qualite-et-ethique',
    title: 'Qualité de service et éthique professionnelle',
    category: 'Engagements',
    excerpt: 'Présentation des grandes orientations de la politique qualité et anti-corruption de GTA.',
    paragraphs: [
      'La politique qualité et anti-corruption de GTA, datée du 12 mai 2025, présente les orientations de l’entreprise.',
      'Elle s’appuie sur une démarche inspirée d’ISO 9001:2015 et des bonnes pratiques d’ISO 37001:2025, sans prétendre à une certification.',
      'Le texte complet est consultable sur la page Nos engagements.',
    ],
    image: PHOTOS.team,
    imageAlt: 'Équipe en réunion de travail',
    author: NEWS_AUTHOR,
  },
  {
    slug: 'documents-transport-routier',
    title: 'Transport routier : anticiper les informations utiles',
    category: 'Transport',
    excerpt: 'Des informations précises sur la marchandise et l’itinéraire aident à construire une réponse adaptée.',
    paragraphs: [
      'Pour étudier un transport routier, il est utile de préciser la nature des marchandises, leur poids et leur volume.',
      'Le lieu de chargement, la destination et la date prévisionnelle complètent la demande.',
    ],
    image: PHOTOS.truckRoad,
    imageAlt: 'Camion sur une route',
    author: NEWS_AUTHOR,
  },
  {
    slug: 'comprendre-le-transit',
    title: 'Comprendre le rôle du transitaire',
    category: 'Conseils pratiques',
    excerpt: 'Un repère simple sur la place du transit dans une chaîne d’approvisionnement.',
    paragraphs: [
      'Le transitaire accompagne les opérateurs dans l’organisation des flux de marchandises et des formalités associées.',
      'Son intervention vise à fluidifier les étapes entre l’expéditeur, les transporteurs et les administrations concernées.',
    ],
    image: PHOTOS.terminal,
    imageAlt: 'Vue aérienne d’un terminal à conteneurs',
    author: NEWS_AUTHOR,
  },
];

export const NEWS_CATEGORIES = [...new Set(NEWS_ARTICLES.map((article) => article.category))];
