import { ChangeDetectionStrategy, Component, inject, OnInit, signal, computed } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CardComponent } from '../../components/card/card';
import { EmptyIllustrationComponent } from '../../components/empty-illustration/empty-illustration';
import { RateableService } from '../../services/rateable.service';
import { AuthService } from '../../services/auth.service';
import { createFeedState, handleRating } from '../../shared/feed-state';

@Component({
  selector: 'app-category-feed',
  imports: [CardComponent, RouterLink, EmptyIllustrationComponent],
  templateUrl: './category-feed.html',
  styleUrl: './category-feed.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryFeedComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly rateableService = inject(RateableService);
  private readonly auth = inject(AuthService);

  /** Shared feed state. */
  readonly feed = createFeedState();

  readonly slug = signal('');

  // Delegate to feed state for template access
  readonly items = this.feed.items;
  readonly currentIndex = this.feed.currentIndex;
  readonly loading = this.feed.loading;
  readonly currentItem = this.feed.currentItem;
  readonly nextItems = this.feed.nextItems;
  readonly isFinished = this.feed.isFinished;
  readonly progress = this.feed.progress;

  readonly categoryName = computed(() => this.items()[0]?.category.name ?? this.slug());

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.slug.set(slug);
    this.loadItems();
  }

  private loadItems(): void {
    this.rateableService.getAll({ category: this.slug(), limit: 100 }).subscribe({
      next: (response) => {
        this.feed.items.set(response.data);
        this.feed.loading.set(false);
      },
      error: () => this.feed.loading.set(false),
    });
  }

  onRated(value: 'like' | 'skip'): void {
    const item = this.currentItem();
    if (!item) return;
    handleRating(this.feed, item, value, (id, v) => this.rateableService.rate(id, v), this.auth, this.router);
  }

  restart(): void {
    this.feed.currentIndex.set(0);
    this.feed.loading.set(true);
    this.loadItems();
  }
}
