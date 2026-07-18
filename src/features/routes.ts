import { authRoutes } from './auth/routes';
import { feedbackRoutes } from './feedback/routes';
import { roadmapRoutes } from './roadmap/routes';
import { suggestionsRoutes } from './suggestions/routes';

/** Routes accessible only when signed OUT (login/register). */
export const publicRoutes = [...authRoutes];

/** Routes that require authentication. */
export const protectedRoutes = [
  ...suggestionsRoutes,
  ...feedbackRoutes,
  ...roadmapRoutes,
];
