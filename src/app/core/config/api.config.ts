import { InjectionToken } from '@angular/core';

/**
 * URL de base de l'API GTA / Kyao Nexus.
 * Chaîne vide : aucun backend connecté (état du POC). Les services refusent
 * alors d'envoyer les demandes au lieu de simuler un succès.
 */
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => '',
});
