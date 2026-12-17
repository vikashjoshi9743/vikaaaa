import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { getRouteIdentity } from './utils/routing';

const rootEl = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const prerenderRoute = rootEl.getAttribute('data-prerender-route');
const currentRouteIdentity = getRouteIdentity(window.location.pathname);

if (rootEl.hasChildNodes() && prerenderRoute === currentRouteIdentity) {
  hydrateRoot(rootEl, app);
} else {
  if (rootEl.hasChildNodes()) {
    rootEl.replaceChildren();
  }
  createRoot(rootEl).render(app);
}
