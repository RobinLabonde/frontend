import { ChangeDetectionStrategy, Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-stats-bar',
  templateUrl: './stats-bar.html',
  styleUrl: './stats-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsBarComponent {
  readonly likes = input.required<number>();
  readonly skips = input.required<number>();

  readonly total = computed(() => this.likes() + this.skips());

  readonly likePercent = computed(() => {
    const t = this.total();
    return t === 0 ? 0 : Math.round((this.likes() / t) * 100);
  });
}
