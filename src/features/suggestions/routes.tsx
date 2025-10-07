import { RouteObject } from 'react-router';

import { Suggestions } from './containers/Suggestions';

export const suggestionsRoutes: RouteObject[] = [
  { path: '/suggestions', Component: Suggestions },
];
