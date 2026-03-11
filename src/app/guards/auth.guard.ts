import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Wait until the initial auth check completes (loading signal becomes false).
 * Returns a promise that resolves once loading is done.
 */
function waitForAuth(auth: AuthService): Promise<void> {
  if (!auth.loading()) return Promise.resolve();
  return new Promise<void>((resolve) => {
    const check = setInterval(() => {
      if (!auth.loading()) {
        clearInterval(check);
        resolve();
      }
    }, 50);
  });
}

/**
 * Route guard: redirects to /login if not authenticated.
 * Waits for the initial auth check to complete before deciding.
 */
export const authGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  await waitForAuth(auth);

  if (auth.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};

/**
 * Route guard: redirects to /me if already authenticated (for login/register pages).
 * Waits for the initial auth check to complete before deciding.
 */
export const guestGuard: CanActivateFn = async () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  await waitForAuth(auth);

  if (!auth.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/me']);
};
