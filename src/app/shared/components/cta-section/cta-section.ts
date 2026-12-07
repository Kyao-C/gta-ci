import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PHOTOS } from '../../../core/data/photos';
import { Icon } from '../icon/icon';
import { Photo } from '../photo/photo';

@Component({
  imports: [Icon, Photo, RouterLink],
  selector: 'app-cta-section',
  templateUrl: './cta-section.html',
})
export class CtaSection {
  readonly title = input('Vous avez un projet d’importation, d’exportation ou de transport ?');
  readonly description = input(
    'Nos équipes sont à votre écoute pour étudier vos besoins et vous proposer une solution adaptée.',
  );
  protected readonly image = PHOTOS.terminal;
}
