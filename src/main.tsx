import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Privacy from './Privacy'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes><Route path="/" element={<App/>}/><Route path="/privacy" element={<Privacy/>}/></Routes>
    </BrowserRouter>
  </React.StrictMode>
)