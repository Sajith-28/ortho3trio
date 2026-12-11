import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/montserrat/latin-400.css';
import '@fontsource/montserrat/latin-500.css';
import '@fontsource/montserrat/latin-600.css';
import '@fontsource/montserrat/latin-700.css';
import '@fontsource/montserrat/latin-600-italic.css';
import montserratRegular from '@fontsource/montserrat/files/montserrat-latin-400-normal.woff2?url';
import './design/tokens.css';
import App from './App';
import './styles.css';
import './styles/foundation.css';
import './styles/home-v2.css';
import './styles/corrections.css';
import './styles/pages.css';

for (const href of [montserratRegular]) {
  const preload = document.createElement('link');
  preload.rel = 'preload';
  preload.as = 'font';
  preload.type = 'font/woff2';
  preload.crossOrigin = 'anonymous';
  preload.href = href;
  document.head.appendChild(preload);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
