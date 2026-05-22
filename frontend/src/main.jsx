import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { Buffer } from 'buffer';
import process from 'process';

// Polyfills needed by ethers
window.Buffer = Buffer;
window.process = process;

// Register evaluator globals (window.EVAL)
import('./utils/eval.js');

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
