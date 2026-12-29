"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback: ReactNode;
  resetLabel: string;
  onReset?: () => void;
}

interface State {
  failed: boolean;
}

/** Isolate a defective learning module from the surrounding application shell. */
export class ComponentErrorBoundary extends Component<Props, State> {
  override state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("[mosta:ui] COMPONENT_ERROR", {
      errorName: error.name,
      componentStack: info.componentStack?.slice(0, 500),
    });
  }

  private reset = (): void => {
    this.setState({ failed: false });
    this.props.onReset?.();
  };

  override render(): ReactNode {
    if (this.state.failed) {
      return (
        <div role="alert" className="border border-accent p-5">
          {this.props.fallback}
          <button type="button" onClick={this.reset} className="mt-4 border border-ink px-4 py-2">
            {this.props.resetLabel}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
