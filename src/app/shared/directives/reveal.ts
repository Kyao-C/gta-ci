import { Directive, ElementRef, afterNextRender, inject, input, signal } from '@angular/core';

/** Animation d'apparition au scroll. Le contenu reste visible côté serveur et sans JavaScript. */
@Directive({
  selector: '[appReveal]',
  host: {
    '[class.reveal]': 'armed()',
    '[class.is-visible]': 'visible()',
    '[style.transition-delay.ms]': 'armed() ? delay() : null',
  },
})
export class Reveal {
  readonly delay = input(0);

  protected readonly armed = signal(false);
  protected readonly visible = signal(false);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    afterNextRender(() => {
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight || !('IntersectionObserver' in window)) {
        return;
      }

      this.armed.set(true);
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            this.visible.set(true);
            observer.disconnect();
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );
      observer.observe(element);
    });
  }
}
