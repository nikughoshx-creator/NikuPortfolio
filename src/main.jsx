import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import './App.css';
import cursorImage from './assets/niku-cursor.png'; // ✅ Import custom image

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
