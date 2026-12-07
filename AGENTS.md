# PROMPT — REFONTE COMPLÈTE DU SITE WEB GTA
## Général Transit Abidjan — Site institutionnel premium

Tu es un Senior Product Designer, Senior UX/UI Designer et Senior Frontend Angular Engineer spécialisé dans la conception de sites institutionnels corporate haut de gamme pour les entreprises internationales de transport, transit, logistique et commerce international.

Ta mission consiste à réaliser une refonte complète du site institutionnel de **Général Transit Abidjan (GTA)**.

Site actuel :
https://gta-ci.com/index.html

Le site doit être entièrement repensé sur les plans :
- Graphique.
- Ergonomique.
- Fonctionnel.
- Structurel.
- Commercial.
- Responsive.

Il ne s'agit pas de modifier quelques couleurs ou de moderniser légèrement les composants existants.

Il faut concevoir une nouvelle expérience digitale institutionnelle, moderne, immersive et professionnelle, capable de renforcer la crédibilité de GTA auprès des entreprises, importateurs, exportateurs, partenaires internationaux et acteurs du commerce international.

Le résultat doit être digne d'une entreprise internationale spécialisée dans le transit et la logistique.

IMPORTANT :
Avant de commencer, analyse le site existant et son contenu afin de comprendre les activités, les services, les engagements, les informations institutionnelles et les coordonnées de GTA.

Ne pas inventer d'informations commerciales, de certifications, de chiffres d'affaires, de références clients, de partenaires ou de performances opérationnelles.

Les informations métier existantes doivent être conservées lorsqu'elles sont vérifiées, mais leur présentation doit être entièrement modernisée.

---

# 1. IDENTITÉ ET POSITIONNEMENT DE GTA

Nom : Général Transit Abidjan

Sigle : GTA

Secteur :
- Transit international.
- Commission en douane.
- Transport maritime.
- Transport aérien.
- Transport routier.
- Transport ferroviaire.
- Logistique.
- Importation et exportation.
- Commerce international.
- Affrètement.

Positionnement :

GTA est une entreprise ivoirienne spécialisée dans le transit, le transport et l'accompagnement des opérations de commerce international.

Elle accompagne les entreprises dans leurs opérations d'importation, d'exportation, de dédouanement et de transport de marchandises.

Le site doit transmettre cinq valeurs fondamentales :

1. Professionnalisme.
2. Fiabilité.
3. Expertise.
4. Réactivité.
5. Maîtrise opérationnelle.

Le message principal doit positionner GTA comme un partenaire de confiance pour les opérations de transit et de logistique.

---

# 2. STACK TECHNIQUE IMPOSÉE

Frontend :
- Angular 22.
- TypeScript strict.
- Angular Standalone Components.
- Angular Router.
- Angular Signals.
- Lazy Loading.
- Reactive Forms.
- Tailwind CSS.
- SCSS.

Contraintes techniques :

- Architecture Angular modulaire.
- Composants réutilisables.
- Services dédiés.
- Interfaces TypeScript.
- Gestion centralisée des données.
- Utilisation de Signals lorsque pertinent.
- Formulaires réactifs avec validation.
- Lazy loading des pages.
- SEO technique.
- Accessibilité.
- Optimisation des performances.

Utiliser Tailwind pour la majorité de la mise en page et SCSS pour les styles spécifiques, les animations et les éléments graphiques complexes.

Ne pas utiliser de styles inline de manière systématique.

Ne pas construire toute l'application dans un seul composant.

Prévoir une architecture qui pourra évoluer vers un véritable CMS ou un backend de gestion de contenu.

Ne pas introduire de backend complexe pour ce POC si le projet actuel est uniquement frontend.

---

# 3. DIRECTION ARTISTIQUE

La nouvelle identité doit conserver la dominance verte du site actuel de GTA.

Créer une identité graphique moderne, corporate et premium.

## Palette de couleurs

Vert principal :
#126B3A

Vert secondaire :
#198754

Vert foncé :
#0B3D25

Vert accent :
#A3D977

Vert très clair :
#F0F7F2

Blanc :
#FFFFFF

Gris clair :
#F5F7F6

Texte principal :
#172B22

Texte secondaire :
#64736A

Les couleurs doivent être utilisées intelligemment.

Le vert principal représente l'identité de GTA.

Le vert accent est utilisé pour les éléments interactifs et les appels à l'action.

Le blanc et les tons neutres assurent la lisibilité et l'élégance.

Éviter les interfaces entièrement vertes.

## Typographie

Utiliser une typographie moderne et professionnelle telle que :
- Inter.
- Manrope.
- Plus Jakarta Sans.

Hiérarchie typographique claire.

Titres affirmés, paragraphes lisibles et espaces généreux.

## Style visuel

Le site doit être :
- Premium.
- Corporate.
- Élégant.
- Moderne.
- Immersif.
- Institutionnel.
- Orienté conversion.

S'inspirer des sites des grandes entreprises internationales de logistique, transport maritime et freight forwarding.

Ne pas reproduire directement le design d'un concurrent.

---

# 4. EXPÉRIENCE VISUELLE ET PHOTOGRAPHIES

Les images doivent jouer un rôle important dans la présentation des activités.

Utiliser des photographies professionnelles, réalistes et de haute qualité représentant :

- Le port d'Abidjan.
- Les terminaux à conteneurs.
- Les navires porte-conteneurs.
- Les avions cargo.
- Les opérations de manutention.
- Les camions et convois routiers.
- Les entrepôts logistiques.
- Les opérations de dédouanement.
- Les collaborateurs du secteur logistique.
- Les infrastructures de transport.

Privilégier de grandes photographies immersives.

Les images doivent être cohérentes avec l'activité de GTA et le contexte africain.

Ne pas utiliser d'illustrations génériques ou de visuels cartoon.

Prévoir des overlays légers lorsque du texte est positionné sur une image.

Utiliser des images optimisées et des formats modernes lorsque disponibles.

Ne jamais déformer les photographies.

Prévoir des images de remplacement propres si les ressources distantes ne sont pas disponibles.

---

# 5. STRUCTURE GÉNÉRALE DU SITE

Créer un header professionnel.

## Header principal

Logo GTA à gauche.

Navigation :
- Accueil.
- À propos.
- Nos services.
- Nos moyens logistiques.
- Nos engagements.
- Actualités.
- Contact.

Actions à droite :
- Bouton Demander un devis.
- Icône ou accès Suivre une expédition, présenté comme un accès au futur portail client si celui-ci n'est pas encore connecté.

Prévoir un header sticky avec un comportement élégant lors du scroll.

Sur mobile, afficher un menu hamburger avec une navigation fluide.

## Footer

Créer un footer complet contenant :

- Logo GTA.
- Présentation courte.
- Liens rapides.
- Nos services.
- Coordonnées.
- Adresse.
- Téléphone.
- Email.
- Horaires.
- Réseaux sociaux si les comptes officiels sont confirmés.
- Mentions légales.
- Politique de confidentialité.
- Copyright.

Conserver les coordonnées officielles vérifiées de GTA.

---

# 6. PAGE D'ACCUEIL — HOMEPAGE

La homepage doit être particulièrement soignée.

Elle doit convaincre un visiteur en quelques secondes de la crédibilité et du professionnalisme de GTA.

## SECTION 1 — HERO SECTION

Créer un hero immersif plein écran ou de grande hauteur.

Image principale :
Un terminal portuaire moderne avec des conteneurs, un porte-conteneurs ou une scène logistique professionnelle.

Utiliser une composition visuelle élégante avec un overlay sombre discret.

Texte principal :

Surtitre :
GÉNÉRAL TRANSIT ABIDJAN

Titre :
« Vos opérations de transit et de logistique, notre expertise au quotidien. »

Sous-titre :
« Des solutions intégrées de transit, de dédouanement et de transport pour accompagner vos opérations d'importation et d'exportation en toute confiance. »

Boutons :
- Découvrir nos services.
- Demander un devis.

Prévoir une animation d'apparition subtile.

Le hero doit être visuellement impressionnant sans nuire à la lisibilité.

## SECTION 2 — BANDEAU DE CONFIANCE

Créer un bandeau élégant mettant en avant les éléments vérifiés de l'entreprise :

- Entreprise créée en 2016.
- Commissionnaire en douane agréé.
- Transit maritime, aérien, routier et ferroviaire.
- Présence opérationnelle aux zones couvertes par GTA.

Ne pas transformer ces informations en statistiques commerciales inventées.

## SECTION 3 — PRÉSENTATION DE GTA

Titre :
« Votre partenaire de confiance en transit et commerce international. »

Présenter GTA avec un texte institutionnel professionnel.

Expliquer :
- Son expérience.
- Son expertise.
- Son accompagnement.
- Son réseau de partenaires.
- Sa capacité à répondre aux besoins de différentes entreprises.

Mise en page :
- Texte à gauche.
- Grande photographie professionnelle à droite.
- Quelques éléments visuels de mise en valeur.
- Bouton En savoir plus.

## SECTION 4 — NOS EXPERTISES

Créer une section premium présentant les quatre grandes catégories d'expertise.

### Transit et dédouanement

Description :
Accompagnement des formalités douanières à l'importation et à l'exportation, dans le respect de la réglementation applicable.

### Transport international

Description :
Solutions de transport maritime, aérien, routier et ferroviaire adaptées aux besoins des clients.

### Logistique et coordination

Description :
Coordination des opérations et accompagnement des marchandises tout au long de leur acheminement.

### Affrètement

Description :
Solutions d'affrètement et organisation du transport de marchandises selon les besoins spécifiques des entreprises.

Chaque expertise doit disposer :
- D'une photographie.
- D'un titre.
- D'une description concise.
- D'un lien En savoir plus.

Créer une grille moderne avec des cartes élégantes et des effets hover discrets.

## SECTION 5 — NOS MODES DE TRANSPORT

Créer une section visuelle immersive présentant les quatre modes de transport.

### Maritime
Photographie de porte-conteneurs et de terminaux portuaires.

### Aérien
Photographie d'avions cargo et d'opérations aéroportuaires.

### Routier
Photographie de camions et de transport routier de marchandises.

### Ferroviaire
Photographie de trains de marchandises.

Prévoir des interactions au survol et des liens vers les pages de services correspondantes.

## SECTION 6 — NOS DOMAINES D'INTERVENTION

Mettre en valeur les domaines dans lesquels GTA intervient :
- Formalités douanières import.
- Formalités douanières export.
- Transit maritime.
- Transit aérien.
- Transit routier.
- Transit ferroviaire.
- Transport de marchandises.
- Régimes et prestations douanières spécifiques confirmés par GTA.

Présenter les informations réglementaires avec prudence et ne pas inventer de prestations.

## SECTION 7 — NOS MOYENS LOGISTIQUES

Créer une section photographique présentant les moyens humains, matériels et le réseau de partenaires de GTA.

Utiliser une galerie immersive.

Prévoir une présentation des moyens réellement confirmés par l'entreprise.

Ne pas inventer une flotte de véhicules ou des équipements détenus par GTA.

Distinguer clairement les moyens propres et ceux de ses partenaires si cette information est disponible.

## SECTION 8 — POURQUOI CHOISIR GTA ?

Créer une section institutionnelle mettant en avant :

- Expertise métier.
- Expérience.
- Accompagnement personnalisé.
- Réseau de partenaires.
- Connaissance des opérations de transit.
- Orientation client.
- Respect des procédures.
- Qualité de service.

Utiliser des icônes professionnelles et des textes concis.

## SECTION 9 — NOS ENGAGEMENTS QUALITÉ

Cette section doit valoriser la politique qualité et anti-corruption publiée par GTA.

Mettre en avant :
- Performance et rigueur.
- Orientation client.
- Maîtrise opérationnelle.
- Amélioration continue.
- Professionnalisme.
- Conformité.
- Sécurité.
- Éthique.

Présenter la démarche qualité inspirée d'ISO 9001:2015 et les bonnes pratiques d'ISO 37001:2025 telles qu'elles sont mentionnées dans la politique de GTA.

IMPORTANT :
Ne pas présenter GTA comme certifiée ISO si aucune certification officielle n'est établie.

Ajouter un bouton :
Consulter notre politique qualité et anti-corruption.

## SECTION 10 — NOTRE VISION

Créer une section visuellement forte mettant en avant l'ambition de GTA de devenir un acteur de référence du transit en Côte d'Ivoire à l'horizon 2030.

Titre :
« Construire aujourd'hui la logistique de demain. »

Utiliser une photographie portuaire ou logistique avec une mise en page éditoriale.

## SECTION 11 — PARTENAIRES

Créer une section destinée à afficher les logos des partenaires officiels de GTA.

Ne pas inventer de logos.

Si les logos ne sont pas disponibles, prévoir un espace administrable avec des placeholders clairement identifiés dans le POC.

## SECTION 12 — CALL TO ACTION

Créer une grande section avec photographie de fond.

Titre :
« Vous avez un projet d'importation, d'exportation ou de transport ? »

Description :
« Nos équipes sont à votre écoute pour étudier vos besoins et vous proposer une solution adaptée. »

Boutons :
- Demander une cotation.
- Nous contacter.

## SECTION 13 — CONTACT

Présenter :
- Adresse à Treichville.
- Téléphone officiel.
- Email officiel.
- Horaires d'ouverture.

Ajouter une carte interactive ou une carte de localisation statique avec un lien vers Google Maps.

Ne pas inventer de coordonnées GPS.

---

# 7. PAGE À PROPOS

Créer une page institutionnelle complète.

Sections :

1. Présentation de Général Transit Abidjan.
2. Histoire et création en 2016.
3. Mission.
4. Vision.
5. Valeurs.
6. Mot du Directeur Général.
7. Expertise et expérience.
8. Engagements.

Le mot du Directeur Général doit être conservé dans son esprit et présenté dans une mise en page éditoriale élégante.

Prévoir une photographie du dirigeant uniquement si une photographie officielle est disponible.

Ne pas générer de faux portrait présenté comme une personne réelle.

---

# 8. PAGE NOS SERVICES

Créer une page de présentation complète des services.

Prévoir des sections dédiées :

- Transit.
- Dédouanement.
- Transport maritime.
- Transport aérien.
- Transport routier.
- Transport ferroviaire.
- Logistique.
- Affrètement.
- Accompagnement import/export.

Chaque service doit posséder :
- Une photographie.
- Une description.
- Les prestations associées.
- Les bénéfices clients.
- Un appel à l'action pour demander un devis.

Prévoir une navigation secondaire entre les services.

---

# 9. PAGE NOS MOYENS LOGISTIQUES

Créer une page immersive avec :
- Galerie photographique.
- Moyens humains.
- Moyens matériels confirmés.
- Infrastructures.
- Réseau de partenaires.
- Capacités opérationnelles.

Mettre en valeur les éléments réellement disponibles.

Prévoir une galerie avec lightbox et navigation.

---

# 10. PAGE NOS ENGAGEMENTS

Créer une page consacrée à la qualité et à la conformité.

Sections :

- Politique qualité.
- Engagement anti-corruption.
- Éthique professionnelle.
- Satisfaction client.
- Sécurité.
- Amélioration continue.
- Maîtrise des procédures.
- Responsabilité.

Proposer un accès au document officiel de politique qualité.

Prévoir un design institutionnel particulièrement rassurant.

---

# 11. PAGE ACTUALITÉS

Créer une page de publications professionnelles.

Fonctionnalités :
- Liste des actualités.
- Catégories.
- Recherche.
- Pagination.
- Détail d'un article.
- Image de couverture.
- Date.
- Auteur.
- Partage.

Créer des contenus fictifs clairement identifiés comme exemples de démonstration.

Ne jamais présenter une actualité fictive comme un événement réellement survenu chez GTA.

---

# 12. PAGE CONTACT

Créer une page de contact moderne.

Afficher les coordonnées officielles.

Prévoir un formulaire :

- Nom et prénom.
- Entreprise.
- Adresse email.
- Téléphone.
- Objet.
- Type de demande.
- Message.

Types de demande :
- Demande d'information.
- Transit et dédouanement.
- Transport.
- Import/export.
- Partenariat.
- Autre.

Validation des champs.

Messages de succès et d'erreur.

Prévoir une architecture de service permettant de connecter ultérieurement le formulaire à une API ou un service email.

Ne pas simuler l'envoi réussi d'un message si aucun service n'est connecté.

---

# 13. FONCTIONNALITÉ COMMERCIALE — DEMANDE DE DEVIS

C'est une fonctionnalité prioritaire.

Créer un parcours de demande de cotation professionnel.

Le formulaire doit être structuré en étapes.

Étape 1 : Informations du demandeur.
- Nom.
- Entreprise.
- Email.
- Téléphone.

Étape 2 : Type de prestation.
- Transit import.
- Transit export.
- Transport maritime.
- Transport aérien.
- Transport routier.
- Transport ferroviaire.
- Affrètement.
- Autre.

Étape 3 : Informations sur la marchandise.
- Nature de la marchandise.
- Poids.
- Volume.
- Nombre de colis.
- Type de conteneur si applicable.

Étape 4 : Informations de transport.
- Pays d'origine.
- Ville ou port de départ.
- Pays de destination.
- Ville ou port d'arrivée.
- Date prévisionnelle.

Étape 5 : Informations complémentaires.
- Description.
- Documents facultatifs si l'upload est pris en charge.

Étape 6 : Récapitulatif et soumission.

Afficher une interface de progression.

La demande doit être validée côté frontend.

Préparer un modèle de données TypeScript pour une future API.

---

# 14. FONCTIONNALITÉ — SUIVI DES EXPÉDITIONS

Créer un point d'entrée visuel dans le header :

« Suivre mon expédition »

Ce service devra être conçu comme un futur accès au portail client Kyao Nexus.

Pour le POC :
- Créer une page de présentation.
- Prévoir un champ de référence de dossier.
- Prévoir un message indiquant que le suivi est disponible aux clients autorisés lorsque le backend n'est pas connecté.
- Préparer le contrat de service nécessaire à une future intégration API.

Ne pas inventer de références de dossiers réels.

Ne pas afficher de données fictives comme si elles correspondaient à de vraies expéditions GTA.

---

# 15. UX/UI ET ANIMATIONS

Le site doit être extrêmement fluide.

Prévoir :
- Animations d'apparition au scroll.
- Transitions douces.
- Hover effects subtils.
- Header sticky.
- Navigation fluide.
- Menus déroulants élégants.
- Galerie avec lightbox.
- Boutons avec états interactifs.
- Formulaires avec feedback immédiat.
- Skeletons lorsque nécessaire.
- Retours visuels après les actions.

Les animations doivent rester discrètes et professionnelles.

Respecter prefers-reduced-motion.

Ne pas multiplier les animations qui dégradent les performances.

---

# 16. RESPONSIVE DESIGN

Le site doit être parfaitement adapté à :

- Desktop.
- Laptop.
- Tablette.
- Smartphone.

Le responsive ne doit pas être une simple réduction de la version desktop.

Repenser les compositions sur mobile.

Prévoir :
- Menu mobile ergonomique.
- Hero adapté.
- Images bien cadrées.
- Cartes empilées.
- Formulaires confortables.
- Boutons accessibles.
- Typographie adaptée.
- Navigation sans débordement horizontal.

Tester les dimensions courantes de smartphones.

---

# 17. SEO ET PERFORMANCE

Mettre en œuvre :

- Titres SEO par page.
- Meta descriptions.
- Balises Open Graph.
- URLs lisibles.
- Hiérarchie H1/H2/H3 correcte.
- Images avec textes alternatifs.
- Lazy loading des images.
- Optimisation des formats.
- Sitemap XML à prévoir.
- Robots.txt.
- Données structurées Schema.org adaptées à l'entreprise.
- Bonnes pratiques Core Web Vitals.

Prévoir le rendu adapté au référencement, idéalement avec Angular SSR ou Prerendering si compatible avec le projet et l'environnement de déploiement.

Éviter les bibliothèques lourdes sans justification.

---

# 18. ACCESSIBILITÉ ET QUALITÉ

Respecter les bonnes pratiques WCAG 2.2 AA autant que possible.

Prévoir :
- Contrastes suffisants.
- Navigation clavier.
- Focus visible.
- Labels sur les champs.
- Textes alternatifs.
- Boutons accessibles.
- Gestion des erreurs.
- Sémantique HTML.

Aucun bouton décoratif.

Aucun lien mort.

Aucune section vide.

Aucun lorem ipsum dans la version de démonstration finale.

Aucune fausse information institutionnelle.

---

# 19. ARCHITECTURE ANGULAR

Organiser le projet de manière modulaire.

Structure indicative :

src/app/
  core/
    services/
    interceptors/
    models/
    config/

  shared/
    components/
    directives/
    pipes/

  features/
    home/
    about/
    services/
    logistics/
    commitments/
    news/
    contact/
    quotation/
    shipment-tracking/

  layout/
    header/
    footer/
    navigation/

  data/
    mock/
    content/

Prévoir des routes lazy-loaded.

Séparer les données du contenu des composants.

Utiliser des composants partagés pour :
- Hero sections.
- Service cards.
- CTA sections.
- Section headers.
- Breadcrumbs.
- Gallery.
- Forms.
- Buttons.
- Navigation.

Prévoir une gestion propre des erreurs et des états de chargement.

---

# 20. MÉTHODOLOGIE D'EXÉCUTION

Ne pas développer toutes les pages en une seule étape.

Procéder comme suit :

Phase 1 :
Analyser le site actuel, son contenu, les ressources disponibles et le projet Angular existant.

Phase 2 :
Proposer le design system, la palette, la typographie, les layouts et l'arborescence.

Phase 3 :
Développer le header, le footer et les composants communs.

Phase 4 :
Développer la homepage complète.

Phase 5 :
Développer les pages institutionnelles.

Phase 6 :
Développer les pages services et moyens logistiques.

Phase 7 :
Développer le formulaire de demande de devis.

Phase 8 :
Développer les pages contact et suivi d'expédition.

Phase 9 :
Optimiser le responsive, le SEO et les performances.

Phase 10 :
Effectuer une revue UX/UI complète et corriger tous les défauts.

Après chaque phase :
- Compiler le projet.
- Vérifier TypeScript.
- Tester les interactions.
- Tester le responsive.
- Vérifier les liens.
- Vérifier l'accessibilité.

Avant de commencer le développement, analyser les fichiers existants et présenter le plan technique.

Ne pas remplacer aveuglément les fichiers existants.

---

# OBJECTIF FINAL

Livrer un site institutionnel GTA entièrement repensé, professionnel, immersif, moderne et responsive.

Le site doit :

1. Renforcer la crédibilité de GTA.
2. Valoriser son expertise en transit et logistique.
3. Présenter clairement ses services.
4. Mettre en avant ses engagements qualité.
5. Faciliter la prise de contact.
6. Générer des demandes de devis.
7. Préparer l'intégration future avec Kyao Nexus.
8. Donner une image d'entreprise moderne et tournée vers l'avenir.

Le visiteur doit immédiatement comprendre que GTA est un partenaire professionnel capable d'accompagner ses opérations de commerce international.

Le résultat doit être digne d'une entreprise de transit et de logistique ambitieuse à l'échelle régionale et internationale.