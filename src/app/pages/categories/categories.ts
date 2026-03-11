import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { BlurImageComponent } from '../../components/blur-image/blur-image';
import { EmptyIllustrationComponent } from '../../components/empty-illustration/empty-illustration';
import type { Category } from '../../models/rateable.model';

@Component({
  selector: 'app-categories',
  imports: [RouterLink, BlurImageComponent, EmptyIllustrationComponent],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoriesComponent implements OnInit {
  private readonly categoryService = inject(CategoryService);

  readonly categories = signal<Category[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
