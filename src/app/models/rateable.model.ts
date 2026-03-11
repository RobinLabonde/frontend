/**
 * Re-export all shared types from @rateables/shared.
 * This barrel exists so existing imports (`../models/rateable.model`) keep working.
 */
export type {
  // Helpers
  PaginatedResponse,
  ApiError,
  // Auth
  User,
  RegisterPayload,
  LoginPayload,
  AuthResponse,
  UpdateProfilePayload,
  ChangePasswordPayload,
  // Category
  CategoryRef,
  Category,
  // Rateable
  RateableType,
  UserRef,
  Rateable,
  CreateRateablePayload,
  UpdateRateablePayload,
  // Rating
  RatingValue,
  CreateRatingPayload,
  Rating,
  RatingWithRateable,
  RatingStats,
  // Leaderboard
  LeaderboardEntry,
} from '@rateables/shared';
