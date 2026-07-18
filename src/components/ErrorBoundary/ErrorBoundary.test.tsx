import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import { ErrorBoundary } from './ErrorBoundary';

// Component that throws an error
const ThrowError = () => {
  throw new Error('Test error');
};

// Component that works fine
const WorkingComponent = () => <div>Working component</div>;

describe('ErrorBoundary', () => {
  it('should render children when there is no error', () => {
    const { getByText } = render(
      <ErrorBoundary>
        <WorkingComponent />
      </ErrorBoundary>,
    );

    expect(getByText('Working component')).toBeInTheDocument();
  });

  it('should render error UI when child component throws', () => {
    // Suppress console.error for this test
    const originalError = console.error;
    console.error = () => {};

    const { getByText } = render(
      <ErrorBoundary>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(getByText('Algo deu errado')).toBeInTheDocument();
    expect(getByText(/Test error/i)).toBeInTheDocument();

    // Restore console.error
    console.error = originalError;
  });

  it('should render custom fallback when provided', () => {
    const originalError = console.error;
    console.error = () => {};

    const customFallback = <div>Custom error message</div>;

    const { getByText } = render(
      <ErrorBoundary fallback={customFallback}>
        <ThrowError />
      </ErrorBoundary>,
    );

    expect(getByText('Custom error message')).toBeInTheDocument();

    console.error = originalError;
  });
});
