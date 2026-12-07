import { Component, ElementRef, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { photoUrl } from '../../../core/data/photos';
import { GalleryImage } from '../../../core/models/site-content';
import { Icon } from '../icon/icon';
import { Photo } from '../photo/photo';

@Component({
  imports: [Icon, Photo],
  selector: 'app-gallery',
  host: { '(document:keydown)': 'onKey($event)' },
  styleUrl: './gallery.scss',
  templateUrl: './gallery.html',
})
export class Gallery {
  readonly images = input.required<GalleryImage[]>();

  protected readonly activeIndex = signal<number | null>(null);
  protected readonly active = computed(() => {
    const index = this.activeIndex();
    return index === null ? null : this.images()[index];
  });
  protected readonly closeButton = viewChild<ElementRef<HTMLButtonElement>>('closeButton');
  protected readonly photoUrl = photoUrl;

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private trigger: HTMLElement | null = null;

  constructor() {
    effect(() => {
      if (this.active()) {
        this.closeButton()?.nativeElement.focus();
      }
    });
  }

  protected open(index: number, event: Event): void {
    this.trigger = event.currentTarget as HTMLElement;
    this.activeIndex.set(index);
  }

  protected close(): void {
    this.activeIndex.set(null);
    this.trigger?.focus();
  }

  protected step(direction: 1 | -1): void {
    const index = this.activeIndex();
    if (index === null) {
      return;
    }
    const total = this.images().length;
    this.activeIndex.set((index + direction + total) % total);
  }

  protected onKey(event: KeyboardEvent): void {
    if (this.activeIndex() === null) {
      return;
    }
    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'ArrowRight') {
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      this.step(-1);
    } else if (event.key === 'Tab') {
      const controls = Array.from(
        this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.control'),
      );
      const current = controls.indexOf(document.activeElement as HTMLButtonElement);
      const next = (current + (event.shiftKey ? -1 : 1) + controls.length) % controls.length;
      event.preventDefault();
      controls[next]?.focus();
    }
  }
}
