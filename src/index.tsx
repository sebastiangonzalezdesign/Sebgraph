import React from 'react'
import { createRoot } from 'react-dom/client'
import './index-critical.scss'
import App from './App'
import { initGA } from './services/analytics'

const rootElement = document.getElementById('root')

if (!rootElement) {
    throw new Error("Root element with id 'root' not found")
}

// Initialize Google Analytics
initGA()

const app = (
    <React.StrictMode>
        <App />
    </React.StrictMode>
)

createRoot(rootElement).render(app)
