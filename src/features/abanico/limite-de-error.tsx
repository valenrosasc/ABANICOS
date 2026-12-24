"use client";

import { Component, type ReactNode } from "react";

/** Si el navegador no puede dibujar en 3D, queda la foto del abanico. */
export class LimiteDeError extends Component<{ children: ReactNode }, { fallo: boolean }> {
  state = { fallo: false };

  static getDerivedStateFromError() {
    return { fallo: true };
  }

  render() {
    return this.state.fallo ? null : this.props.children;
  }
}
