import { Injectable, inject, signal, computed, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of } from 'rxjs';
import { environment } from '../config/environment';
import type {
  User,
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
  ChangePasswordPayload,
  RatingWithRateable,
  PaginatedResponse,
} from '../models/rateable.model';

const TOKEN_KEY = 'rateables_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly api = environment.apiBase;

  /** Current authenticated user (null when logged out). */
  readonly user = signal<User | null>(null);

  /** Whether the user is authenticated. */
  readonly isAuthenticated = computed(() => this.user() !== null);

  /** Whether an initial auth check is in progress. */
  readonly loading = signal(true);

  constructor() {
    // On app start, try to restore session from stored token
    const token = this.getToken();
    if (token) {
      this.fetchMe().subscribe({
        next: (user) => {
          this.user.set(user);
          this.loading.set(false);
        },
        error: () => {
          this.removeToken();
          this.loading.set(false);
        },
      });
    } else {
      this.loading.set(false);
    }
  }

  /** Register a new account. */
  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/auth/register`, payload).pipe(
      tap((res) => {
        this.setToken(res.token);
        this.user.set(res.user);
      }),
    );
  }

  /** Log in with email + password. */
  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.api}/auth/login`, payload).pipe(
      tap((res) => {
        this.setToken(res.token);
        this.user.set(res.user);
      }),
    );
  }

  /** Log out and redirect to home. */
  logout(): void {
    this.removeToken();
    this.user.set(null);
    this.router.navigate(['/']);
  }

  /** Update the current user's profile. */
  updateProfile(payload: UpdateProfilePayload): Observable<User> {
    return this.http.patch<User>(`${this.api}/auth/me`, payload).pipe(
      tap((user) => this.user.set(user)),
    );
  }

  /** Change password. */
  changePassword(payload: ChangePasswordPayload): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.api}/auth/me/password`, payload);
  }

  /** Get the current user's ratings (liked/skipped items). */
  getMyRatings(options?: { value?: 'like' | 'skip'; page?: number; limit?: number }): Observable<PaginatedResponse<RatingWithRateable>> {
    const params: Record<string, string | number> = {};
    if (options?.value) params['value'] = options.value;
    if (options?.page) params['page'] = options.page;
    if (options?.limit) params['limit'] = options.limit;
    return this.http.get<PaginatedResponse<RatingWithRateable>>(`${this.api}/auth/me/ratings`, { params });
  }

  /** Get the stored JWT token. */
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  /** Fetch current user profile from the API. */
  private fetchMe(): Observable<User> {
    return this.http.get<User>(`${this.api}/auth/me`);
  }

  private setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  private removeToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }
}
