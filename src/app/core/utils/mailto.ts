import { SITE_CONTACT } from '../data/site-content';

/** Construit un lien mailto : alternative réelle tant qu'aucun service d'envoi n'est connecté. */
export function buildMailto(subject: string, lines: string[]): string {
  const body = lines.join('\n');
  return `mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
