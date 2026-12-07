import { Component, computed, input, signal } from '@angular/core';
import { photoUrl } from '../../../core/data/photos';

const WIDTHS = [480, 800, 1200, 1800];

/** Photographie responsive : remplit son parent, avec repli propre si la ressource distante échoue. */
@Component({
  selector: 'app-photo',
  styleUrl: './photo.scss',
  templateUrl: './photo.html',
})
export class Photo {
  readonly id = input.required<string>();
  readonly alt = input.required<string>();
  readonly priority = input(false);
  readonly sizes = input('100vw');

  protected readonly failed = signal(false);
  protected readonly src = computed(() => photoUrl(this.id(), 1200));
  protected readonly srcset = computed(() =>
    WIDTHS.map((width) => `${photoUrl(this.id(), width)} ${width}w`).join(', '),
  );
}
