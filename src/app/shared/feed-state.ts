import { signal, computed, Signal, WritableSignal, Injector, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import type { Rateable } from '../models/rateable.model';
import { AuthService } from '../services/auth.service';

/**
 * Reusable feed state manager for card swiping + optimistic rating.
 * Encapsulates the shared logic between FeedComponent and CategoryFeedComponent.
 */
export interface FeedState {
  /** All loaded rateables. */
  readonly items: WritableSignal<Rateable[]>;
  /** Index of the currently displayed card. */
  readonly currentIndex: WritableSignal<number>;
  /** Loading state. */
  readonly loading: WritableSignal<boolean>;
  /** The current item to show. */
  readonly currentItem: Signal<Rateable | null>;
  /** Next 2 items for stacked deck preview. */
  readonly nextItems: Signal<Rateable[]>;
  /** Whether the feed is exhausted. */
  readonly isFinished: Signal<boolean>;
  /** Progress indicator (1-based). */
  readonly progress: Signal<string>;
}

/** Creates a feed state with all derived signals. */
export function createFeedState(): FeedState {
  const items = signal<Rateable[]>([]);
  const currentIndex = signal(0);
  const loading = signal(true);

  const currentItem = computed(() => items()[currentIndex()] ?? null);
  const nextItems = computed(() => {
    const idx = currentIndex();
    const all = items();
    return all.slice(idx + 1, idx + 3);
  });
  const isFinished = computed(() => currentIndex() >= items().length && !loading());
  const progress = computed(
    () => `${Math.min(currentIndex() + 1, items().length)} / ${items().length}`,
  );

  return { items, currentIndex, loading, currentItem, nextItems, isFinished, progress };
}

/**
 * Handle a rating with optimistic update + rollback on failure.
 * If the user is not authenticated, redirects to login instead of rating.
 */
export function handleRating(
  feed: FeedState,
  item: Rateable,
  value: 'like' | 'skip',
  rateCall: (id: number, value: 'like' | 'skip') => Observable<unknown>,
  auth: AuthService,
  router: Router,
): void {
  // Gate: require login before first swipe
  if (!auth.isAuthenticated()) {
    router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
    return;
  }

  // Optimistic update
  feed.items.update((list) =>
    list.map((r) =>
      r.id === item.id
        ? {
            ...r,
            likes: r.likes + (value === 'like' ? 1 : 0),
            skips: r.skips + (value === 'skip' ? 1 : 0),
          }
        : r,
    ),
  );
  feed.currentIndex.update((i) => i + 1);

  // Persist to server, rollback on failure
  rateCall(item.id, value).subscribe({
    error: () => {
      feed.items.update((list) =>
        list.map((r) =>
          r.id === item.id
            ? {
                ...r,
                likes: r.likes - (value === 'like' ? 1 : 0),
                skips: r.skips - (value === 'skip' ? 1 : 0),
              }
            : r,
        ),
      );
    },
  });
}
