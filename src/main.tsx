import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { Test } from './features/test';

const rootElement = document.getElementById('root');

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <Test />
    </StrictMode>,
  );
}
