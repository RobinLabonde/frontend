import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

/**
 * Functional HTTP interceptor that logs errors centrally.
 * Keeps error-handling logic out of individual services/components.
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      // Only log URL, method, status — never request bodies (may contain auth tokens)
      console.error(`[HTTP ${req.method}] ${req.url} → ${error.status} ${error.statusText ?? ''}`);
      return throwError(() => error);
    }),
  );
};
