// This file starts the React application in the page's root element.
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Shared page styles such as the background and font.
import './index.css';

// Find the root placeholder and render the main component inside it.
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode can flag common issues during development.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
