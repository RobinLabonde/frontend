import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Animated SVG empty state illustrations.
 * Variants: 'done' (all rated), 'empty' (no data), 'not-found' (404), 'mailbox' (empty category).
 */
@Component({
  selector: 'app-empty-illustration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="empty-illustration flex justify-center">
      @switch (variant()) {
        @case ('done') {
          <!-- Confetti / celebration -->
          <svg viewBox="0 0 120 120" class="w-28 h-28" aria-hidden="true">
            <circle cx="60" cy="60" r="40" fill="none" stroke="url(#grad-done)" stroke-width="3" class="anim-draw" />
            <path d="M42 62 l12 12 l24 -28" fill="none" stroke="url(#grad-done)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-check" />
            <!-- Confetti particles -->
            <circle cx="30" cy="28" r="3" class="anim-confetti c1" fill="#FF4B72" />
            <circle cx="90" cy="24" r="2.5" class="anim-confetti c2" fill="#FF8F50" />
            <circle cx="22" cy="70" r="2" class="anim-confetti c3" fill="#2DD4BF" />
            <circle cx="98" cy="68" r="3" class="anim-confetti c4" fill="#3B82F6" />
            <circle cx="50" cy="18" r="2" class="anim-confetti c5" fill="#FF4B72" />
            <circle cx="76" cy="16" r="2.5" class="anim-confetti c6" fill="#FF8F50" />
            <defs>
              <linearGradient id="grad-done" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FF4B72" />
                <stop offset="100%" stop-color="#FF8F50" />
              </linearGradient>
            </defs>
          </svg>
        }
        @case ('empty') {
          <!-- Empty chart / no data -->
          <svg viewBox="0 0 120 120" class="w-28 h-28" aria-hidden="true">
            <rect x="20" y="70" width="16" height="30" rx="4" class="anim-bar b1" fill="#FF4B72" opacity="0.25" />
            <rect x="42" y="50" width="16" height="50" rx="4" class="anim-bar b2" fill="#FF8F50" opacity="0.35" />
            <rect x="64" y="35" width="16" height="65" rx="4" class="anim-bar b3" fill="#2DD4BF" opacity="0.3" />
            <rect x="86" y="55" width="16" height="45" rx="4" class="anim-bar b4" fill="#3B82F6" opacity="0.25" />
            <line x1="15" y1="100" x2="108" y2="100" stroke="currentColor" stroke-width="1.5" opacity="0.2" />
            <circle cx="60" cy="52" r="16" fill="none" stroke="url(#grad-empty)" stroke-width="2" class="anim-pulse-ring" />
            <text x="55" y="57" font-size="14" fill="url(#grad-empty)" class="anim-pulse-ring">?</text>
            <defs>
              <linearGradient id="grad-empty" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FF4B72" />
                <stop offset="100%" stop-color="#FF8F50" />
              </linearGradient>
            </defs>
          </svg>
        }
        @case ('not-found') {
          <!-- Search / not found -->
          <svg viewBox="0 0 120 120" class="w-28 h-28" aria-hidden="true">
            <circle cx="52" cy="52" r="28" fill="none" stroke="url(#grad-nf)" stroke-width="3" class="anim-draw" />
            <line x1="72" y1="72" x2="100" y2="100" stroke="url(#grad-nf)" stroke-width="4" stroke-linecap="round" class="anim-draw-handle" />
            <line x1="42" y1="46" x2="62" y2="46" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity="0.3" />
            <path d="M40 58 q12 8 24 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.3" />
            <defs>
              <linearGradient id="grad-nf" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FF4B72" />
                <stop offset="100%" stop-color="#3B82F6" />
              </linearGradient>
            </defs>
          </svg>
        }
        @case ('mailbox') {
          <!-- Empty mailbox -->
          <svg viewBox="0 0 120 120" class="w-28 h-28" aria-hidden="true">
            <rect x="30" y="40" width="60" height="50" rx="8" fill="none" stroke="url(#grad-mb)" stroke-width="2.5" class="anim-draw" />
            <path d="M30 50 l30 22 l30 -22" fill="none" stroke="url(#grad-mb)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="anim-draw-flap" />
            <circle cx="60" cy="30" r="4" class="anim-float" fill="#FF4B72" opacity="0.5" />
            <circle cx="48" cy="24" r="2.5" class="anim-float f2" fill="#FF8F50" opacity="0.4" />
            <circle cx="72" cy="26" r="3" class="anim-float f3" fill="#2DD4BF" opacity="0.4" />
            <defs>
              <linearGradient id="grad-mb" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FF4B72" />
                <stop offset="100%" stop-color="#FF8F50" />
              </linearGradient>
            </defs>
          </svg>
        }
      }
    </div>
  `,
  styles: `
    /* Draw-on animation (circle, lines) */
    .anim-draw {
      stroke-dasharray: 260;
      stroke-dashoffset: 260;
      animation: draw 1s ease-out 0.2s forwards;
    }
    .anim-check {
      stroke-dasharray: 60;
      stroke-dashoffset: 60;
      animation: draw 0.5s ease-out 0.8s forwards;
    }
    .anim-draw-handle {
      stroke-dasharray: 50;
      stroke-dashoffset: 50;
      animation: draw 0.5s ease-out 0.7s forwards;
    }
    .anim-draw-flap {
      stroke-dasharray: 100;
      stroke-dashoffset: 100;
      animation: draw 0.6s ease-out 0.6s forwards;
    }
    @keyframes draw {
      to { stroke-dashoffset: 0; }
    }

    /* Confetti floating particles */
    .anim-confetti {
      opacity: 0;
      animation: confetti-pop 0.6s ease-out forwards;
    }
    .c1 { animation-delay: 0.5s; }
    .c2 { animation-delay: 0.6s; }
    .c3 { animation-delay: 0.7s; }
    .c4 { animation-delay: 0.8s; }
    .c5 { animation-delay: 0.55s; }
    .c6 { animation-delay: 0.65s; }
    @keyframes confetti-pop {
      0%   { opacity: 0; transform: scale(0) translateY(10px); }
      60%  { opacity: 1; transform: scale(1.4) translateY(-6px); }
      100% { opacity: 0.8; transform: scale(1) translateY(0); }
    }

    /* Bar chart rise animation */
    .anim-bar {
      transform-origin: bottom center;
      animation: bar-rise 0.6s ease-out forwards;
      transform: scaleY(0);
    }
    .b1 { animation-delay: 0.1s; }
    .b2 { animation-delay: 0.2s; }
    .b3 { animation-delay: 0.3s; }
    .b4 { animation-delay: 0.4s; }
    @keyframes bar-rise {
      to { transform: scaleY(1); }
    }

    /* Pulsing ring */
    .anim-pulse-ring {
      animation: pulse-ring 2s ease-in-out infinite;
    }
    @keyframes pulse-ring {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50%      { opacity: 0.8; transform: scale(1.05); }
    }

    /* Floating dots */
    .anim-float {
      animation: float-up 2.5s ease-in-out infinite;
    }
    .f2 { animation-delay: 0.4s; }
    .f3 { animation-delay: 0.8s; }
    @keyframes float-up {
      0%, 100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }

    @media (prefers-reduced-motion: reduce) {
      .anim-draw, .anim-check, .anim-draw-handle, .anim-draw-flap,
      .anim-confetti, .anim-bar, .anim-pulse-ring, .anim-float {
        animation: none;
        opacity: 1;
        stroke-dashoffset: 0;
        transform: none;
      }
    }
  `,
})
export class EmptyIllustrationComponent {
  /** Which illustration to show. */
  readonly variant = input<'done' | 'empty' | 'not-found' | 'mailbox'>('empty');
}
