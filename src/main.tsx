import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { ToastProvider } from './components/Toast';
import { AccountGate } from './features/auth/Account';
// @ts-ignore — SCSS side-effect imports are handled by the bundler.
import './styles/main.scss';
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ToastProvider><AccountGate><App /></AccountGate></ToastProvider>
  </React.StrictMode>,
);
