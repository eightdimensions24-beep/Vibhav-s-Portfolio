import React from 'react';
import { createRoot } from 'react-dom/client';

// Locally bundled fonts — zero external CDN or cloud dependencies
import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';

import './styles/tokens.css';
import './styles/base.css';
import App from './App.jsx';

const rootEl = document.getElementById('root');
createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
