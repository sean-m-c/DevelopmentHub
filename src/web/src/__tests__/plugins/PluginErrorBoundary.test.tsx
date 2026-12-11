import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PluginErrorBoundary } from '../../plugins/PluginErrorBoundary';

function BrokenComponent(): never {
  throw new Error('boom');
}

describe('PluginErrorBoundary', () => {
  it('reports a render error without removing other components', () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      render(
        <>
          <PluginErrorBoundary pluginId="com.test.broken">
            <BrokenComponent />
          </PluginErrorBoundary>
          <PluginErrorBoundary pluginId="com.test.working">
            <button>Working action</button>
          </PluginErrorBoundary>
        </>,
      );
      expect(screen.getByRole('alert')).toHaveTextContent('Plugin error');
      expect(screen.getByRole('button', { name: 'Working action' })).toBeEnabled();
      expect(log).toHaveBeenCalledWith('[Plugin com.test.broken] Failed to render', expect.any(Error));
    } finally {
      log.mockRestore();
    }
  });
});
