import { ChangeDetectionStrategy, Component, signal, OnInit, OnDestroy } from '@angular/core';

/**
 * Displays a top-banner when the browser goes offline.
 * Automatically hides when connectivity is restored.
 */
@Component({
  selector: 'app-offline-banner',
  template: `
    @if (offline()) {
      <div
        role="alert"
        class="fixed top-0 inset-x-0 z-[100] bg-amber-500 text-white text-center text-sm font-semibold py-2 shadow-lg animate-slide-down"
      >
        ⚠️ You are offline — some features may be unavailable.
      </div>
    }
  `,
  styles: [`
    @keyframes slide-down {
      from { transform: translateY(-100%); }
      to   { transform: translateY(0); }
    }
    .animate-slide-down {
      animation: slide-down 0.3s ease-out;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OfflineBannerComponent implements OnInit, OnDestroy {
  readonly offline = signal(!navigator.onLine);

  private onlineHandler = () => this.offline.set(false);
  private offlineHandler = () => this.offline.set(true);

  ngOnInit(): void {
    window.addEventListener('online', this.onlineHandler);
    window.addEventListener('offline', this.offlineHandler);
  }

  ngOnDestroy(): void {
    window.removeEventListener('online', this.onlineHandler);
    window.removeEventListener('offline', this.offlineHandler);
  }
}
