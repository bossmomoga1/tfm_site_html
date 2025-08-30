import React from 'react';
import ReactDOM from 'react-dom/client';
import ProductsPage from './pages/ProductsPage';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <ProductsPage />
  </React.StrictMode>
);