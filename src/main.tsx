import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
const App = React.lazy(() => import('./App'));
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <React.Suspense
      fallback={<div className="grid min-h-screen place-items-center">Loading WebcamTest…</div>}
    >
      <App />
    </React.Suspense>
  </React.StrictMode>,
);
