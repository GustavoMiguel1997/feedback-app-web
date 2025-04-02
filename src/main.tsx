import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Providers } from './providers';

import './index.css';

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <Providers />
    </StrictMode>,
  );
}
