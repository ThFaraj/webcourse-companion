// src/components/ErrorBoundary.jsx — Catches a crash in any page so the site shows a message
// instead of a blank white screen. Error boundaries must be class components: React calls
// getDerivedStateFromError (to show the fallback) and componentDidCatch (to report the error).
// `resetKey` changes when the user navigates, so moving to another page clears the error.

import { Component } from 'react';
import { reportError } from '../lib/monitoring';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    const withComponents = new Error(error?.message || String(error));
    withComponents.stack = `${error?.stack || ''}\nComponent stack:${info?.componentStack || ''}`;
    reportError(withComponents, 'react-render');
  }

  componentDidUpdate(prevProps) {
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <section className="card" role="alert" style={{ textAlign: 'center', padding: '2.5rem' }}>
        <h1>Something went wrong on this page</h1>
        <p className="muted">
          The problem has been reported automatically. Reloading usually fixes it — your saved work is safe.
        </p>
        <div className="toolbar" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload the page
          </button>
          <a href="/" className="btn btn-outline">
            Back to Modules
          </a>
        </div>
      </section>
    );
  }
}
