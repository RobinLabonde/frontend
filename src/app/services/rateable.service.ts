import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { Rateable, Rating, CreateRatingPayload, CreateRateablePayload, UpdateRateablePayload, PaginatedResponse, RatingStats } from '../models/rateable.model';
import { environment } from '../config/environment';

@Injectable({ providedIn: 'root' })
export class RateableService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiBase;

  /** Fetch paginated rateables with optional category filter. */
  getAll(options?: { page?: number; limit?: number; category?: string }): Observable<PaginatedResponse<Rateable>> {
    let params = new HttpParams();
    if (options?.page) params = params.set('page', options.page);
    if (options?.limit) params = params.set('limit', options.limit);
    if (options?.category) params = params.set('category', options.category);
    return this.http.get<PaginatedResponse<Rateable>>(`${this.api}/rateables`, { params });
  }

  /** Fetch a single rateable by id. */
  getById(id: number): Observable<Rateable> {
    return this.http.get<Rateable>(`${this.api}/rateables/${id}`);
  }

  /** Create a new rateable. */
  create(payload: CreateRateablePayload): Observable<Rateable> {
    return this.http.post<Rateable>(`${this.api}/rateables`, payload);
  }

  /** Update an existing rateable. */
  update(id: number, payload: UpdateRateablePayload): Observable<Rateable> {
    return this.http.put<Rateable>(`${this.api}/rateables/${id}`, payload);
  }

  /** Delete a rateable. */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/rateables/${id}`);
  }

  /** Fetch rateables created by the current user. */
  getMine(options?: { page?: number; limit?: number }): Observable<PaginatedResponse<Rateable>> {
    let params = new HttpParams();
    if (options?.page) params = params.set('page', options.page);
    if (options?.limit) params = params.set('limit', options.limit);
    return this.http.get<PaginatedResponse<Rateable>>(`${this.api}/auth/me/rateables`, { params });
  }

  /** Submit a like or skip rating. */
  rate(rateableId: number, value: 'like' | 'skip'): Observable<Rating> {
    const body: CreateRatingPayload = { value };
    return this.http.post<Rating>(`${this.api}/rateables/${rateableId}/ratings`, body);
  }

  /** Get aggregated stats for a rateable. */
  getStats(rateableId: number): Observable<RatingStats> {
    return this.http.get<RatingStats>(`${this.api}/rateables/${rateableId}/ratings/stats`);
  }
}
