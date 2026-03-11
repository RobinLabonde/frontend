import { ChangeDetectionStrategy, Component, inject, signal, computed, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RateableService } from '../../services/rateable.service';
import { CategoryService } from '../../services/category.service';
import { ToastService } from '../../services/toast.service';
import type { Category, RateableType, Rateable } from '../../models/rateable.model';

@Component({
  selector: 'app-create-rateable',
  imports: [FormsModule, RouterLink],
  templateUrl: './create-rateable.html',
  styleUrl: './create-rateable.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateRateableComponent implements OnInit {
  private readonly rateableService = inject(RateableService);
  private readonly categoryService = inject(CategoryService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);

  /** null = create mode, number = edit mode. */
  readonly editId = signal<number | null>(null);
  readonly loading = signal(false);

  // Form fields
  readonly title = signal('');
  readonly description = signal('');
  readonly type = signal<RateableType>('image');
  readonly imageUrl = signal('');
  readonly textContent = signal('');
  readonly categoryId = signal<number | null>(null);
  readonly submitting = signal(false);

  // Categories list
  readonly categories = signal<Category[]>([]);

  readonly isEdit = computed(() => this.editId() !== null);
  readonly pageTitle = computed(() => this.isEdit() ? 'Edit Post' : 'Create Post');

  /** Whether the form is valid. */
  readonly isValid = computed(() => {
    if (!this.title() || !this.categoryId()) return false;
    if (this.type() === 'text' && !this.textContent()) return false;
    return true;
  });

  ngOnInit(): void {
    // Load categories
    this.categoryService.getAll().subscribe({
      next: (cats) => this.categories.set(cats),
    });

    // Check if editing
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId.set(Number(id));
      this.loading.set(true);
      this.rateableService.getById(Number(id)).subscribe({
        next: (item) => this.populateForm(item),
        error: () => {
          this.toast.error('Item not found');
          this.router.navigate(['/my-posts']);
        },
      });
    }
  }

  private populateForm(item: Rateable): void {
    this.title.set(item.title);
    this.description.set(item.description ?? '');
    this.type.set(item.type);
    this.imageUrl.set(item.imageUrl ?? '');
    this.textContent.set(item.textContent ?? '');
    this.categoryId.set(item.categoryId);
    this.loading.set(false);
  }

  onTypeChange(type: RateableType): void {
    this.type.set(type);
  }

  onSubmit(): void {
    if (!this.isValid()) return;
    this.submitting.set(true);

    const payload = {
      title: this.title(),
      description: this.description() || undefined,
      type: this.type(),
      imageUrl: this.type() === 'image' && this.imageUrl() ? this.imageUrl() : undefined,
      textContent: this.type() === 'text' ? this.textContent() : undefined,
      categoryId: this.categoryId()!,
    };

    const request$ = this.isEdit()
      ? this.rateableService.update(this.editId()!, payload)
      : this.rateableService.create(payload);

    request$.subscribe({
      next: (item) => {
        this.submitting.set(false);
        this.toast.success(this.isEdit() ? 'Post updated!' : 'Post created!');
        this.router.navigate(['/rateables', item.id]);
      },
      error: (err) => {
        this.submitting.set(false);
        this.toast.error(err.error?.error ?? 'Something went wrong.');
      },
    });
  }
}
