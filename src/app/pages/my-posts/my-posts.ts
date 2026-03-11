import { ChangeDetectionStrategy, Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RateableService } from '../../services/rateable.service';
import { ToastService } from '../../services/toast.service';
import { BlurImageComponent } from '../../components/blur-image/blur-image';
import { AnimatedNumberComponent } from '../../components/animated-number/animated-number';
import { EmptyIllustrationComponent } from '../../components/empty-illustration/empty-illustration';
import type { Rateable } from '../../models/rateable.model';

@Component({
  selector: 'app-my-posts',
  imports: [RouterLink, BlurImageComponent, AnimatedNumberComponent, EmptyIllustrationComponent],
  templateUrl: './my-posts.html',
  styleUrl: './my-posts.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyPostsComponent implements OnInit {
  private readonly rateableService = inject(RateableService);
  private readonly toast = inject(ToastService);

  readonly items = signal<Rateable[]>([]);
  readonly total = signal(0);
  readonly loading = signal(true);

  /** Track which item is being deleted (for optimistic UI). */
  readonly deletingId = signal<number | null>(null);

  ngOnInit(): void {
    this.loadPosts();
  }

  private loadPosts(): void {
    this.loading.set(true);
    this.rateableService.getMine({ limit: 100 }).subscribe({
      next: (res) => {
        this.items.set(res.data);
        this.total.set(res.total);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  onDelete(item: Rateable): void {
    if (!confirm(`Delete "${item.title}"? This cannot be undone.`)) return;

    this.deletingId.set(item.id);
    const previousItems = this.items();

    // Optimistic removal
    this.items.update((list) => list.filter((r) => r.id !== item.id));
    this.total.update((t) => t - 1);

    this.rateableService.delete(item.id).subscribe({
      next: () => {
        this.deletingId.set(null);
        this.toast.success('Post deleted');
      },
      error: () => {
        // Rollback
        this.items.set(previousItems);
        this.total.update((t) => t + 1);
        this.deletingId.set(null);
        this.toast.error('Failed to delete post');
      },
    });
  }
}
