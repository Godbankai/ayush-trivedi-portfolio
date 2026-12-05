"use client";

import React, { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class CanvasErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.warn("3D WebGL Canvas failed to initialize, falling back to 2D view:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#070c14] via-[#091522] to-[#040810] p-6 text-center">
          <div className="max-w-md space-y-3">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-2xl">
              ⚡
            </div>
            <h3 className="text-white font-bold text-lg">Interactive Workstation</h3>
            <p className="text-white/50 text-xs font-mono">
              Hardware accelerated WebGL is currently unavailable or disabled in your browser. All interactive sections and projects below are fully active.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

