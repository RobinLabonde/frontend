import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import type { LeaderboardEntry } from '../models/rateable.model';
import { environment } from '../config/environment';

@Injectable({ providedIn: 'root' })
export class LeaderboardService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiBase;

  /** Fetch top-rated rateables. */
  getTopRated(limit = 10): Observable<LeaderboardEntry[]> {
    const params = new HttpParams().set('limit', limit);
    return this.http.get<LeaderboardEntry[]>(`${this.api}/leaderboard`, { params });
  }
}
