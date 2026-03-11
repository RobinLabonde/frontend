import { ChangeDetectionStrategy, Component, inject, signal, computed, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { CardComponent } from '../../components/card/card';
import { CategoryChipsComponent } from '../../components/category-chips/category-chips';
import { EmptyIllustrationComponent } from '../../components/empty-illustration/empty-illustration';
import { RateableService } from '../../services/rateable.service';
import { AuthService } from '../../services/auth.service';
import { ToastService } from '../../services/toast.service';
import { createFeedState, handleRating } from '../../shared/feed-state';

/** Pull distance (px) needed to trigger a refresh. */
const PULL_THRESHOLD = 80;

@Component({
  selector: 'app-feed',
  imports: [CardComponent, CategoryChipsComponent, EmptyIllustrationComponent],
  templateUrl: './feed.html',
  styleUrl: './feed.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeedComponent implements OnInit {
  private readonly rateableService = inject(RateableService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);

  /** Shared feed state (items, currentIndex, loading, derived signals). */
  readonly feed = createFeedState();

  // Delegate to feed state for template access
  readonly items = this.feed.items;
  readonly currentIndex = this.feed.currentIndex;
  readonly loading = this.feed.loading;
  readonly currentItem = this.feed.currentItem;
  readonly nextItems = this.feed.nextItems;
  readonly isFinished = this.feed.isFinished;
  readonly progress = this.feed.progress;

  /** Total items available on the server. */
  readonly total = signal(0);

  /** Active category filter. */
  readonly selectedCategory = signal('');

  /** Screen-reader live announcement. */
  readonly announcement = signal('');

  /** Pull-to-refresh: vertical pull distance. */
  readonly pullY = signal(0);

  /** Pull-to-refresh: whether currently refreshing. */
  readonly refreshing = signal(false);

  /** Pull-to-refresh: proportion 0–1 for indicator sizing. */
  readonly pullProgress = computed(() => Math.min(this.pullY() / PULL_THRESHOLD, 1));

  private pullStartY = 0;
  private pullPointerId: number | null = null;

  ngOnInit(): void {
    this.loadItems();
  }

  /** Handle keyboard shortcuts for rating. */
  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (this.isFinished() || this.loading()) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.onRated('like');
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.onRated('skip');
    }
  }

  /** Filter by category. */
  onCategoryChange(slug: string): void {
    this.selectedCategory.set(slug);
    this.feed.currentIndex.set(0);
    this.feed.loading.set(true);
    this.loadItems();
  }

  /** Fetch rateables from the API. */
  private loadItems(): void {
    const category = this.selectedCategory();
    this.rateableService.getAll({ limit: 100, ...(category ? { category } : {}) }).subscribe({
      next: (response) => {
        this.feed.items.set(response.data);
        this.total.set(response.total);
        this.feed.loading.set(false);
      },
      error: () => this.feed.loading.set(false),
    });
  }

  /** Handle a rating from the card and advance to next. */
  onRated(value: 'like' | 'skip'): void {
    const item = this.currentItem();
    if (!item) return;

    handleRating(this.feed, item, value, (id, v) => this.rateableService.rate(id, v), this.auth, this.router);

    // Announce to screen readers
    this.announcement.set(`${value === 'like' ? 'Liked' : 'Skipped'} ${item.title}`);
  }

  /** Restart the feed from the beginning. */
  restart(): void {
    this.feed.currentIndex.set(0);
    this.feed.loading.set(true);
    this.loadItems();
  }

  // ── Pull-to-refresh ──────────────────────────────────

  onPullStart(event: PointerEvent): void {
    if (!event.isPrimary || this.refreshing()) return;
    const el = (event.currentTarget as HTMLElement);
    if (el.scrollTop > 0) return;
    this.pullStartY = event.clientY;
    this.pullPointerId = event.pointerId;
  }

  onPullMove(event: PointerEvent): void {
    if (event.pointerId !== this.pullPointerId) return;
    const dy = event.clientY - this.pullStartY;
    this.pullY.set(Math.max(0, Math.min(dy * 0.5, PULL_THRESHOLD * 1.5)));
  }

  onPullEnd(event: PointerEvent): void {
    if (event.pointerId !== this.pullPointerId) return;
    this.pullPointerId = null;

    if (this.pullY() >= PULL_THRESHOLD) {
      this.refreshing.set(true);
      this.pullY.set(PULL_THRESHOLD * 0.5);
      this.loadItems();
      setTimeout(() => {
        this.refreshing.set(false);
        this.pullY.set(0);
      }, 600);
    } else {
      this.pullY.set(0);
    }
  }
}
