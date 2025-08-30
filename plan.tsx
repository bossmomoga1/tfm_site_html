import React from 'react';
import ReactDOM from 'react-dom/client';
import PlanPage from './pages/PlanPage';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <PlanPage />
  </React.StrictMode>
);