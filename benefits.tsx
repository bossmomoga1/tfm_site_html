import React from 'react';
import ReactDOM from 'react-dom/client';
import BenefitsPage from './pages/BenefitsPage';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <BenefitsPage />
  </React.StrictMode>
);