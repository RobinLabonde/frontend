import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RateableService } from '../../services/rateable.service';
import { ToastService } from '../../services/toast.service';
import { StatsBarComponent } from '../../components/stats-bar/stats-bar';
import { BlurImageComponent } from '../../components/blur-image/blur-image';
import { EmptyIllustrationComponent } from '../../components/empty-illustration/empty-illustration';
import type { Rateable, RatingStats } from '../../models/rateable.model';

@Component({
  selector: 'app-detail',
  imports: [RouterLink, StatsBarComponent, BlurImageComponent, EmptyIllustrationComponent],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly rateableService = inject(RateableService);
  private readonly toastService = inject(ToastService);

  readonly item = signal<Rateable | null>(null);
  readonly stats = signal<RatingStats | null>(null);
  readonly loading = signal(true);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.loading.set(false);
      return;
    }

    this.rateableService.getById(id).subscribe({
      next: (rateable) => {
        this.item.set(rateable);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });

    this.rateableService.getStats(id).subscribe({
      next: (data) => this.stats.set(data),
    });
  }

  /** Rate and update local state. */
  onRate(value: 'like' | 'skip'): void {
    const current = this.item();
    if (!current) return;

    // Optimistic update
    this.item.set({
      ...current,
      likes: current.likes + (value === 'like' ? 1 : 0),
      skips: current.skips + (value === 'skip' ? 1 : 0),
    });
    this.stats.update((s) =>
      s
        ? {
            likes: s.likes + (value === 'like' ? 1 : 0),
            skips: s.skips + (value === 'skip' ? 1 : 0),
            total: s.total + 1,
          }
        : s,
    );

    this.rateableService.rate(current.id, value).subscribe({
      error: () => {
        this.toastService.error('Failed to save rating. Please try again.');
        // Revert
        this.item.set(current);
        this.stats.update((s) =>
          s
            ? {
                likes: s.likes - (value === 'like' ? 1 : 0),
                skips: s.skips - (value === 'skip' ? 1 : 0),
                total: s.total - 1,
              }
            : s,
        );
      },
    });
  }
}
