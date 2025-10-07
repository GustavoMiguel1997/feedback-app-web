import { RouteObject } from 'react-router';

import { Login } from './containers/Login';
import { Register } from './containers/Register';

export const authRoutes: RouteObject[] = [
  { path: '/', Component: Login },
  { path: '/login', Component: Login },
  { path: '/register', Component: Register },
];
