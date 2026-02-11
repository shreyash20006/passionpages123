
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error("Critical Error: Could not find root element in index.html");
} else {
  try {
    const root = createRoot(rootElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (error) {
    console.error("React Rendering Error:", error);
    rootElement.innerHTML = `
      <div style="padding: 40px; font-family: -apple-system, sans-serif; text-align: center; color: #334155;">
        <h1 style="font-size: 24px; font-weight: 800; margin-bottom: 16px;">Application Error</h1>
        <p style="font-size: 14px; opacity: 0.8; line-height: 1.6;">
          The Passion Pages portal encountered a loading issue.<br/>
          Please refresh the page or contact support if the problem persists.
        </p>
        <div style="margin-top: 24px; font-family: monospace; font-size: 12px; color: #ef4444; background: #fef2f2; padding: 12px; border-radius: 8px; display: inline-block;">
          ${error instanceof Error ? error.message : "Unknown initialization error"}
        </div>
      </div>
    `;
  }
}
