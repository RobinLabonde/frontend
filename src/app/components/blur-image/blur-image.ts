import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

/**
 * Wraps an `<img>` with a blurred colour placeholder that fades out
 * once the full image has loaded.
 */
@Component({
  selector: 'app-blur-image',
  template: `
    <div class="relative overflow-hidden" [class]="containerClass()">
      <!-- Blurred placeholder -->
      @if (!loaded()) {
        <div
          class="absolute inset-0 animate-pulse"
          [style.background]="placeholderColor()"
          [style.filter]="'blur(20px)'"
        ></div>
      }
      <!-- Actual image -->
      <img
        [src]="src()"
        [alt]="alt()"
        [class]="imgClass()"
        [class.opacity-0]="!loaded()"
        [class.opacity-100]="loaded()"
        class="transition-opacity duration-300"
        draggable="false"
        (load)="onLoad()"
      />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlurImageComponent {
  /** Image source URL. */
  readonly src = input.required<string>();

  /** Alt text. */
  readonly alt = input('');

  /** Tailwind classes for the outer container. */
  readonly containerClass = input('');

  /** Tailwind classes for the `<img>` element. */
  readonly imgClass = input('w-full h-full object-cover');

  /** Background color shown while loading. Defaults to the styleguide sunset-pink/warm-orange gradient. */
  readonly placeholderColor = input('linear-gradient(135deg, #FF4B72 0%, #FF8F50 100%)');

  /** Whether the image has finished loading. */
  readonly loaded = signal(false);

  onLoad(): void {
    this.loaded.set(true);
  }
}
