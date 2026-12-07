import { Component } from "react";

/** If anything unexpected breaks, guests see a graceful message instead of a blank page. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="fatal" role="alert">
        <p className="script-title">With love</p>
        <p>Something went wrong while opening the invitation.</p>
        <button type="button" className="action-btn action-btn--solid" onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }
}
