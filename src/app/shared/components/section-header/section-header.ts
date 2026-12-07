import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  template: `
    <div [class]="'max-w-3xl ' + (align() === 'center' ? 'mx-auto text-center' : '')" [class.on-dark]="light()">
      <span class="eyebrow">{{ eyebrow() }}</span>
      <h2
        class="mt-4 text-[clamp(1.85rem,3.6vw,2.9rem)]"
        [class]="light() ? 'text-white' : 'text-gta-dark'"
      >
        {{ title() }}
      </h2>
      @if (description()) {
        <p class="mt-5 text-base leading-relaxed md:text-lg" [class]="light() ? 'text-white/80' : 'text-muted'">
          {{ description() }}
        </p>
      }
    </div>
  `,
})
export class SectionHeader {
  readonly eyebrow = input.required<string>();
  readonly title = input.required<string>();
  readonly description = input('');
  readonly align = input<'left' | 'center'>('left');
  readonly light = input(false);
}
