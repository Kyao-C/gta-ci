import {
  Feature,
  GalleryImage,
  Partner,
  ServiceCardData,
  ServiceDetail,
  TransportMode,
} from '../models/site-content';
import { PHOTOS } from './photos';

export const SITE_CONTACT = {
  address: 'Treichville, Rue 12, Avenue 1, Abidjan',
  postalBox: '01 BP 10268 Abidjan 01',
  email: 'generaltransitabj@gmail.com',
  hours: 'Du lundi au vendredi, de 08 h à 18 h',
  phone: '+225 27 21 25 08 11',
  phoneLink: '+2252721250811',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Treichville+Rue+12+Avenue+1+Abidjan',
  mapsEmbed: 'https://maps.google.com/maps?q=Treichville%20Rue%2012%20Avenue%201%20Abidjan&output=embed',
  policyUrl: 'https://gta-ci.com/qualite.php',
} as const;

export const SERVICE_CARDS: ServiceCardData[] = [
  {
    title: 'Transit et dédouanement',
    description:
      'Accompagnement des formalités douanières à l’importation et à l’exportation, dans le respect de la réglementation applicable.',
    image: PHOTOS.port,
    imageAlt: 'Terminal portuaire avec portiques et conteneurs',
    link: '/services',
    fragment: 'transit',
  },
  {
    title: 'Transport international',
    description:
      'Solutions de transport maritime, aérien, routier et ferroviaire adaptées aux besoins des clients.',
    image: PHOTOS.ship,
    imageAlt: 'Navire porte-conteneurs en mer',
    link: '/services',
    fragment: 'maritime',
  },
  {
    title: 'Logistique et coordination',
    description:
      'Coordination des opérations et accompagnement des marchandises tout au long de leur acheminement.',
    image: PHOTOS.warehouse,
    imageAlt: 'Entrepôt logistique avec rayonnages et marchandises',
    link: '/services',
    fragment: 'logistique',
  },
  {
    title: 'Affrètement',
    description:
      'Solutions d’affrètement et organisation du transport de marchandises selon les besoins spécifiques des entreprises.',
    image: PHOTOS.truck,
    imageAlt: 'Camion de transport de marchandises sur la route',
    link: '/services',
    fragment: 'affretement',
  },
];

export const TRANSPORT_MODES: TransportMode[] = [
  {
    label: 'Maritime',
    description: 'Transit et transport par voie maritime, du terminal au dédouanement.',
    image: PHOTOS.ship,
    imageAlt: 'Porte-conteneurs chargé en mer',
    icon: 'ship',
    fragment: 'maritime',
  },
  {
    label: 'Aérien',
    description: 'Solutions de transit et de transport aérien pour vos expéditions.',
    image: PHOTOS.air,
    imageAlt: 'Aile d’avion au-dessus des nuages',
    icon: 'plane',
    fragment: 'aerien',
  },
  {
    label: 'Routier',
    description: 'Acheminement routier de marchandises et coordination des opérations.',
    image: PHOTOS.truckRoad,
    imageAlt: 'Camion de marchandises sur une route',
    icon: 'truck',
    fragment: 'routier',
  },
  {
    label: 'Ferroviaire',
    description: 'Transit et transport de marchandises par voie ferroviaire.',
    image: PHOTOS.rail,
    imageAlt: 'Train de marchandises sur une voie ferrée',
    icon: 'train',
    fragment: 'ferroviaire',
  },
];

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    id: 'transit',
    title: 'Transit',
    icon: 'swap',
    summary:
      'En tant que commissionnaire en douane agréé, GTA vous accompagne dans l’organisation de vos opérations de transit.',
    image: PHOTOS.terminal,
    imageAlt: 'Vue aérienne d’un terminal à conteneurs',
    offerings: [
      'Organisation des opérations de transit import et export',
      'Suivi du dossier avec les intervenants concernés',
      'Conseil sur les informations et documents à préparer',
    ],
    benefits: ['Un interlocuteur dédié', 'Une démarche structurée', 'Des échanges réactifs'],
    quoteService: 'Transit import',
  },
  {
    id: 'dedouanement',
    title: 'Dédouanement',
    icon: 'clipboard',
    summary:
      'Accompagnement des formalités douanières à l’importation et à l’exportation, dans le respect de la réglementation applicable.',
    image: PHOTOS.parcels,
    imageAlt: 'Colis et marchandises préparés pour une expédition',
    offerings: [
      'Formalités douanières à l’import',
      'Formalités douanières à l’export',
      'Régimes et prestations douanières spécifiques, selon votre situation',
    ],
    benefits: ['Respect des procédures', 'Conformité réglementaire', 'Sérénité dans vos opérations'],
    quoteService: 'Transit export',
  },
  {
    id: 'maritime',
    title: 'Transport maritime',
    icon: 'ship',
    summary: 'Solutions de transit et de transport par voie maritime adaptées à la nature de vos marchandises.',
    image: PHOTOS.ship,
    imageAlt: 'Navire porte-conteneurs en mer',
    offerings: ['Transit maritime', 'Organisation du transport de conteneurs', 'Coordination portuaire'],
    benefits: ['Solutions adaptées', 'Coordination de bout en bout', 'Suivi attentif'],
    quoteService: 'Transport maritime',
  },
  {
    id: 'aerien',
    title: 'Transport aérien',
    icon: 'plane',
    summary: 'Transit et organisation du transport aérien pour des expéditions nécessitant rapidité et suivi.',
    image: PHOTOS.air,
    imageAlt: 'Avion en vol au-dessus des nuages',
    offerings: ['Transit aérien', 'Organisation du transport de fret aérien', 'Formalités associées'],
    benefits: ['Réactivité', 'Accompagnement personnalisé', 'Informations claires'],
    quoteService: 'Transport aérien',
  },
  {
    id: 'routier',
    title: 'Transport routier',
    icon: 'truck',
    summary: 'Organisation du transport routier de marchandises et coordination des acheminements.',
    image: PHOTOS.truckRoad,
    imageAlt: 'Camion sur une route de montagne',
    offerings: ['Transit routier', 'Transport de marchandises', 'Coordination des acheminements'],
    benefits: ['Flexibilité', 'Suivi de l’acheminement', 'Solution adaptée au besoin'],
    quoteService: 'Transport routier',
  },
  {
    id: 'ferroviaire',
    title: 'Transport ferroviaire',
    icon: 'train',
    summary: 'Transit et transport de marchandises par voie ferroviaire, selon les besoins de vos opérations.',
    image: PHOTOS.rail,
    imageAlt: 'Train de marchandises sur une voie ferrée',
    offerings: ['Transit ferroviaire', 'Organisation du transport de marchandises', 'Formalités associées'],
    benefits: ['Alternative de transport', 'Coordination des étapes', 'Accompagnement dédié'],
    quoteService: 'Transport ferroviaire',
  },
  {
    id: 'logistique',
    title: 'Logistique et coordination',
    icon: 'warehouse',
    summary:
      'Coordination des opérations et accompagnement des marchandises tout au long de leur acheminement.',
    image: PHOTOS.warehouse,
    imageAlt: 'Entrepôt logistique organisé',
    offerings: [
      'Coordination des différentes étapes de l’opération',
      'Communication avec les intervenants concernés',
      'Accompagnement jusqu’à la livraison',
    ],
    benefits: ['Visibilité sur l’opération', 'Gain de temps', 'Maîtrise des délais'],
    quoteService: 'Autre',
  },
  {
    id: 'affretement',
    title: 'Affrètement',
    icon: 'boxes',
    summary:
      'Solutions d’affrètement et organisation du transport de marchandises selon les besoins spécifiques des entreprises.',
    image: PHOTOS.truck,
    imageAlt: 'Camion de transport de marchandises',
    offerings: ['Étude du besoin de transport', 'Organisation de l’affrètement', 'Coordination avec les transporteurs'],
    benefits: ['Réponse sur mesure', 'Optimisation des coûts et des délais', 'Interlocuteur unique'],
    quoteService: 'Affrètement',
  },
  {
    id: 'import-export',
    title: 'Accompagnement import/export',
    icon: 'globe',
    summary:
      'Un accompagnement global de vos opérations d’importation et d’exportation, de la préparation à l’acheminement.',
    image: PHOTOS.port,
    imageAlt: 'Port avec portiques et conteneurs empilés',
    offerings: [
      'Analyse de votre besoin import ou export',
      'Coordination transit, dédouanement et transport',
      'Conseil tout au long du dossier',
    ],
    benefits: ['Vision d’ensemble', 'Service personnalisé', 'Coûts, délais et qualité optimisés'],
    quoteService: 'Transit import',
  },
];

export const INTERVENTION_AREAS = [
  'Formalités douanières import',
  'Formalités douanières export',
  'Transit maritime',
  'Transit aérien',
  'Transit routier',
  'Transit ferroviaire',
  'Transport de marchandises',
  'Régimes et prestations douanières spécifiques',
];

export const WHY_GTA: Feature[] = [
  { icon: 'award', title: 'Expertise métier', text: 'Une équipe de professionnels du transit, de la logistique et du commerce international.' },
  { icon: 'clock', title: 'Expérience', text: 'Une entreprise créée en 2016, dirigée par des cadres expérimentés.' },
  { icon: 'users', title: 'Accompagnement personnalisé', text: 'Un service tenant compte des exigences propres à votre activité.' },
  { icon: 'globe', title: 'Réseau de partenaires', text: 'Une capacité à mobiliser les relais nécessaires à vos opérations.' },
  { icon: 'swap', title: 'Connaissance du transit', text: 'La maîtrise des opérations de transit et de dédouanement.' },
  { icon: 'heart', title: 'Orientation client', text: 'Une collaboration gagnant-gagnant fondée sur l’écoute.' },
  { icon: 'clipboard', title: 'Respect des procédures', text: 'Des procédures suivies avec rigueur pour sécuriser chaque dossier.' },
  { icon: 'target', title: 'Qualité de service', text: 'Une optimisation des coûts, des délais et de la qualité de service.' },
];

export const QUALITY_PILLARS: Feature[] = [
  { icon: 'target', title: 'Performance et rigueur', text: 'Standardiser nos activités et suivre nos objectifs.' },
  { icon: 'heart', title: 'Orientation client', text: 'Écoute client et détection des besoins non explicites.' },
  { icon: 'clipboard', title: 'Maîtrise opérationnelle', text: 'Contrôle renforcé du respect des procédures.' },
  { icon: 'refresh', title: 'Amélioration continue', text: 'Améliorer en continu la qualité de nos activités.' },
  { icon: 'users', title: 'Professionnalisme', text: 'Renforcer la compétence et la motivation des équipes.' },
  { icon: 'scale', title: 'Conformité', text: 'Respect des lois et règlements nationaux et internationaux.' },
  { icon: 'shield', title: 'Sécurité', text: 'Des prestations fiables et sécurisées.' },
  { icon: 'lock', title: 'Éthique', text: 'Tolérance zéro envers toute forme de corruption.' },
];

export const VALUES: Feature[] = [
  { icon: 'users', title: 'Professionnalisme', text: 'Des équipes expertes, formées aux réglementations douanières.' },
  { icon: 'shield', title: 'Fiabilité', text: 'Des prestations fiables et sécurisées.' },
  { icon: 'award', title: 'Expertise', text: 'Le savoir-faire acquis dans le transit, la logistique et le commerce international.' },
  { icon: 'clock', title: 'Réactivité', text: 'Une écoute attentive et des réponses adaptées à vos échéances.' },
  { icon: 'clipboard', title: 'Maîtrise opérationnelle', text: 'La rigueur dans le respect des procédures.' },
];

export const LOGISTICS_GALLERY: GalleryImage[] = [
  { id: PHOTOS.port, alt: 'Portiques et conteneurs dans un terminal portuaire', label: 'Terminal portuaire' },
  { id: PHOTOS.terminal, alt: 'Vue aérienne d’un terminal à conteneurs', label: 'Parc à conteneurs' },
  { id: PHOTOS.ship, alt: 'Porte-conteneurs en mer', label: 'Transport maritime' },
  { id: PHOTOS.warehouse, alt: 'Entrepôt avec rayonnages', label: 'Entreposage' },
  { id: PHOTOS.handling, alt: 'Préparation d’un colis pour expédition', label: 'Manutention' },
  { id: PHOTOS.truckRoad, alt: 'Camion sur la route', label: 'Transport routier' },
  { id: PHOTOS.rail, alt: 'Train de marchandises', label: 'Transport ferroviaire' },
  { id: PHOTOS.team, alt: 'Équipe de professionnels en réunion', label: 'Équipes' },
  { id: PHOTOS.parcels, alt: 'Colis et marchandises à expédier', label: 'Marchandises' },
];

/** Logos de partenaires : à renseigner par GTA. Tant que la liste est vide, des emplacements sont affichés. */
export const PARTNERS: Partner[] = [];
