import { ChangeDetectionStrategy, Component, input, signal, effect, OnDestroy } from '@angular/core';

/**
 * Animates a number from its previous value to the current value.
 * Usage: `<app-animated-number [value]="42" />`
 */
@Component({
  selector: 'app-animated-number',
  template: '{{ display() }}',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnimatedNumberComponent implements OnDestroy {
  /** The target number to animate towards. */
  readonly value = input.required<number>();

  /** Currently displayed (tween) number. */
  readonly display = signal(0);

  private rafId = 0;
  private startValue = 0;
  private startTime = 0;
  private static readonly DURATION = 400; // ms

  constructor() {
    effect(() => {
      const target = this.value();
      this.animateTo(target);
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
  }

  private animateTo(target: number): void {
    cancelAnimationFrame(this.rafId);
    this.startValue = this.display();
    this.startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - this.startTime;
      const progress = Math.min(elapsed / AnimatedNumberComponent.DURATION, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(this.startValue + (target - this.startValue) * eased);
      this.display.set(current);

      if (progress < 1) {
        this.rafId = requestAnimationFrame(tick);
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }
}
