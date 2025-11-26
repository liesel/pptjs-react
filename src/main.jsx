import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { SlidesProvider } from './contexts/SlidesContext';
import { PresentationProvider } from './contexts/PresentationContext';
import { ToastProvider } from './components/common/Toast';
import App from './App.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SlidesProvider>
      <PresentationProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </PresentationProvider>
    </SlidesProvider>
  </StrictMode>
);
