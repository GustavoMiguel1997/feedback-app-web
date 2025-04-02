import { feedbackRoutes } from './feedback/routes';
import { roadmapRoutes } from './roadmap/routes';
import { suggestionsRoutes } from './suggestions/routes';

export const routes = [
  ...suggestionsRoutes,
  ...feedbackRoutes,
  ...roadmapRoutes,
];
