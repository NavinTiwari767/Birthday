// main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Prevent service worker errors in invalid contexts
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    try {
      if (document.documentElement) {
        navigator.serviceWorker.getRegistrations().catch(() => {});
      }
    } catch (e) {
      console.warn('Service worker registration skipped:', e);
    }
  });
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);