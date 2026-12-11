import { Component, type ReactNode } from 'react';

/** Isolates rendering errors in a plugin component from the surrounding host UI. */
export class PluginErrorBoundary extends Component<
  { pluginId: string; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error(`[Plugin ${this.props.pluginId}] Failed to render`, error);
  }

  render() {
    if (this.state.failed) {
      return <span role="alert" title={this.props.pluginId}>Plugin error</span>;
    }
    return this.props.children;
  }
}
