import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-not-found',
  template: `
    <section class="wrap section text-center">
      <p class="eyebrow">Erreur 404</p>
      <h1 class="mt-4 text-5xl text-gta-dark">Page introuvable</h1>
      <p class="mx-auto mt-5 max-w-lg text-muted">La page que vous recherchez n’existe pas ou a été déplacée.</p>
      <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a routerLink="/" class="btn btn-primary">Retour à l’accueil</a>
        <a routerLink="/contact" class="btn btn-outline">Nous contacter</a>
      </div>
    </section>
  `,
})
export class NotFound {}
