import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LeaderboardService } from '../../services/leaderboard.service';
import { BlurImageComponent } from '../../components/blur-image/blur-image';
import { AnimatedNumberComponent } from '../../components/animated-number/animated-number';
import { EmptyIllustrationComponent } from '../../components/empty-illustration/empty-illustration';
import type { LeaderboardEntry } from '../../models/rateable.model';

@Component({
  selector: 'app-leaderboard',
  imports: [RouterLink, BlurImageComponent, AnimatedNumberComponent, EmptyIllustrationComponent],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeaderboardComponent implements OnInit {
  private readonly leaderboardService = inject(LeaderboardService);

  readonly entries = signal<LeaderboardEntry[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.leaderboardService.getTopRated(20).subscribe({
      next: (data) => {
        this.entries.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  /** Returns Tailwind classes for the rank badge based on position. */
  rankClass(index: number): string {
    switch (index) {
      case 0: return 'bg-yellow-100 text-yellow-700';
      case 1: return 'bg-gray-100 text-gray-600';
      case 2: return 'bg-orange-100 text-orange-600';
      default: return 'bg-gray-50 text-gray-400';
    }
  }
}
