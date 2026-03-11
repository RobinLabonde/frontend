import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import type { Category } from '../models/rateable.model';
import { environment } from '../config/environment';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiBase;

  /** Cached categories observable — shared across all subscribers. */
  private categories$: Observable<Category[]> | null = null;

  /** Fetch all categories (cached after first call). */
  getAll(): Observable<Category[]> {
    if (!this.categories$) {
      this.categories$ = this.http.get<Category[]>(`${this.api}/categories`).pipe(
        shareReplay({ bufferSize: 1, refCount: false }),
      );
    }
    return this.categories$;
  }

  /** Fetch a single category by slug. */
  getBySlug(slug: string): Observable<Category> {
    return this.http.get<Category>(`${this.api}/categories/${slug}`);
  }

  /** Invalidate the category cache (e.g. after creating a new category). */
  invalidateCache(): void {
    this.categories$ = null;
  }
}
