/** Modèles d'échange prévus pour la future API GTA / Kyao Nexus. */

export const REQUEST_TYPES = [
  'Demande d’information',
  'Transit et dédouanement',
  'Transport',
  'Import/export',
  'Partenariat',
  'Autre',
] as const;

export interface ContactRequest {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  requestType: (typeof REQUEST_TYPES)[number];
  message: string;
}

export const QUOTE_SERVICES = [
  'Transit import',
  'Transit export',
  'Transport maritime',
  'Transport aérien',
  'Transport routier',
  'Transport ferroviaire',
  'Affrètement',
  'Autre',
] as const;

export type QuoteService = (typeof QUOTE_SERVICES)[number];

export interface QuoteRequest {
  applicant: {
    fullName: string;
    company: string;
    email: string;
    phone: string;
  };
  service: QuoteService;
  cargo: {
    nature: string;
    weightKg: number | null;
    volumeM3: number | null;
    packages: number | null;
    containerType: string;
  };
  route: {
    originCountry: string;
    originPlace: string;
    destinationCountry: string;
    destinationPlace: string;
    expectedDate: string;
  };
  notes: string;
}

export interface ShipmentEvent {
  label: string;
  occurredAt: string;
  location?: string;
}

/** Réponse attendue de l'API de suivi (portail client Kyao Nexus). */
export interface ShipmentStatus {
  reference: string;
  status: string;
  updatedAt: string;
  events: ShipmentEvent[];
}

export interface SubmissionReceipt {
  id: string;
  receivedAt: string;
}
