import { ChangeDetectionStrategy, Component, inject, signal, computed, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { BlurImageComponent } from '../../components/blur-image/blur-image';
import { AnimatedNumberComponent } from '../../components/animated-number/animated-number';
import { EmptyIllustrationComponent } from '../../components/empty-illustration/empty-illustration';
import { getInitials } from '../../shared/utils';
import type { RatingWithRateable } from '../../models/rateable.model';

@Component({
  selector: 'app-me',
  imports: [RouterLink, BlurImageComponent, AnimatedNumberComponent, EmptyIllustrationComponent],
  templateUrl: './me.html',
  styleUrl: './me.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MeComponent implements OnInit {
  protected readonly auth = inject(AuthService);

  readonly likedItems = signal<RatingWithRateable[]>([]);
  readonly totalLikes = signal(0);
  readonly totalSkips = signal(0);
  readonly loading = signal(true);

  /** Active tab: 'likes' or 'skips'. */
  readonly activeTab = signal<'likes' | 'skips'>('likes');

  /** Items to display based on active tab. */
  readonly displayItems = signal<RatingWithRateable[]>([]);

  /** User initials for fallback avatar. */
  readonly initials = computed(() => getInitials(this.auth.user()?.displayName ?? ''));

  ngOnInit(): void {
    this.loadRatings('likes');
  }

  switchTab(tab: 'likes' | 'skips'): void {
    this.activeTab.set(tab);
    this.loadRatings(tab);
  }

  private loadRatings(tab: 'likes' | 'skips'): void {
    this.loading.set(true);
    const value = tab === 'likes' ? 'like' : 'skip';

    this.auth.getMyRatings({ value, limit: 100 }).subscribe({
      next: (res) => {
        this.displayItems.set(res.data);
        if (tab === 'likes') {
          this.totalLikes.set(res.total);
        } else {
          this.totalSkips.set(res.total);
        }
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });

    // Also fetch the other count in background
    const otherValue = tab === 'likes' ? 'skip' : 'like';
    this.auth.getMyRatings({ value: otherValue, limit: 1 }).subscribe({
      next: (res) => {
        if (tab === 'likes') {
          this.totalSkips.set(res.total);
        } else {
          this.totalLikes.set(res.total);
        }
      },
    });
  }
}
