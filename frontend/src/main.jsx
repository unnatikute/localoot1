import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/index.css';


import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";
axios.interceptors.request.use((config) => {
  if (typeof config.url === "string" && config.url.startsWith("http://localhost:8080")) {
    config.url = API_URL + config.url.slice("http://localhost:8080".length);
  }
  return config;
});
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);


