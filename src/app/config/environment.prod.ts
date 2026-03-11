/** Production environment configuration — used when Angular builds with `--configuration production`. */
export const environment = {
  /** In production, the API is served from the same origin. */
  apiBase: '/api',
} as const;
