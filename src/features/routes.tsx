import { authRoutes } from './auth/routes';
import { feedbackRoutes } from './feedback/routes';
import { roadmapRoutes } from './roadmap/routes';
import { suggestionsRoutes } from './suggestions/routes';

export const routes = [
  ...authRoutes,
  ...suggestionsRoutes,
  ...feedbackRoutes,
  ...roadmapRoutes,
];
