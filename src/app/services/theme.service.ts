import { Injectable, signal, effect } from '@angular/core';

export type Theme = 'light' | 'dark';

/**
 * Service managing the application color theme.
 * Persists the user's preference to localStorage and applies a `dark` class
 * on the <html> element for Tailwind's `dark:` variant to work.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly STORAGE_KEY = 'rateables-theme';

  /** Current theme signal. */
  readonly theme = signal<Theme>(this.initialTheme());

  /** Whether dark mode is active. */
  readonly isDark = () => this.theme() === 'dark';

  constructor() {
    effect(() => {
      const t = this.theme();
      document.documentElement.classList.toggle('dark', t === 'dark');
      localStorage.setItem(this.STORAGE_KEY, t);
    });
  }

  /** Toggle between light and dark. */
  toggle(): void {
    this.theme.set(this.isDark() ? 'light' : 'dark');
  }

  /** Resolve initial theme from localStorage or OS preference. */
  private initialTheme(): Theme {
    const stored = localStorage.getItem(this.STORAGE_KEY) as Theme | null;
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
