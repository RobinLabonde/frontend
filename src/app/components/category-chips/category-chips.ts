import { ChangeDetectionStrategy, Component, inject, OnInit, signal, input, output } from '@angular/core';
import { CategoryService } from '../../services/category.service';
import type { Category } from '../../models/rateable.model';

@Component({
  selector: 'app-category-chips',
  templateUrl: './category-chips.html',
  styleUrl: './category-chips.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryChipsComponent implements OnInit {
  private readonly categoryService = inject(CategoryService);

  /** Currently selected category slug (empty = all). */
  readonly selected = input('');

  /** Emits the selected category slug. */
  readonly selectionChange = output<string>();

  readonly categories = signal<Category[]>([]);

  ngOnInit(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => this.categories.set(data),
    });
  }

  select(slug: string): void {
    this.selectionChange.emit(slug);
  }
}
