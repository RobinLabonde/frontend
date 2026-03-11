import { ChangeDetectionStrategy, Component, input, output, signal, ElementRef, viewChild } from '@angular/core';
import { BlurImageComponent } from '../blur-image/blur-image';
import { AnimatedNumberComponent } from '../animated-number/animated-number';
import type { Rateable } from '../../models/rateable.model';

/** Minimum horizontal drag distance (px) to trigger a swipe. */
const SWIPE_THRESHOLD = 100;

@Component({
  selector: 'app-card',
  imports: [BlurImageComponent, AnimatedNumberComponent],
  templateUrl: './card.html',
  styleUrl: './card.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardComponent {
  /** The rateable item to display. */
  readonly item = input.required<Rateable>();

  /** Emits 'like' or 'skip' when the user rates. */
  readonly rated = output<'like' | 'skip'>();

  /** Current horizontal drag offset (px). */
  readonly dragX = signal(0);

  /** Whether the card is currently being dragged. */
  readonly dragging = signal(false);

  /** Exit direction for fly-out animation: 'left' | 'right' | null. */
  readonly exitDir = signal<'left' | 'right' | null>(null);

  private startX = 0;
  private pointerId: number | null = null;

  onPointerDown(event: PointerEvent): void {
    // Only track primary pointer (left click / first touch)
    if (!event.isPrimary) return;
    this.pointerId = event.pointerId;
    this.startX = event.clientX;
    this.dragging.set(true);
    (event.target as HTMLElement).setPointerCapture(event.pointerId);
  }

  onPointerMove(event: PointerEvent): void {
    if (event.pointerId !== this.pointerId) return;
    this.dragX.set(event.clientX - this.startX);
  }

  onPointerUp(event: PointerEvent): void {
    if (event.pointerId !== this.pointerId) return;
    this.dragging.set(false);
    this.pointerId = null;

    const dx = this.dragX();
    if (Math.abs(dx) >= SWIPE_THRESHOLD) {
      const value: 'like' | 'skip' = dx > 0 ? 'like' : 'skip';
      this.flyOut(value);
    } else {
      // Snap back
      this.dragX.set(0);
    }
  }

  onLike(): void {
    this.flyOut('like');
  }

  onSkip(): void {
    this.flyOut('skip');
  }

  /** Animate card off-screen then emit. */
  private flyOut(value: 'like' | 'skip'): void {
    this.exitDir.set(value === 'like' ? 'right' : 'left');
    this.haptic();
    // Wait for CSS fly-out animation to finish
    setTimeout(() => {
      this.exitDir.set(null);
      this.dragX.set(0);
      this.rated.emit(value);
    }, 350);
  }

  /** Trigger haptic feedback on supported devices. */
  private haptic(): void {
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  }

  /** Opacity of the like/skip overlay (0 to 1). */
  get overlayOpacity(): number {
    return Math.min(Math.abs(this.dragX()) / SWIPE_THRESHOLD, 1);
  }

  /** Whether the drag is leaning towards 'like'. */
  get isLikeDrag(): boolean {
    return this.dragX() > 0;
  }
}
