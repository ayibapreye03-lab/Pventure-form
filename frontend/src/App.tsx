import React from 'react'
import Questionnaire from './components/Questionnaire'

export default function App() {
  return (
    <div className="app-root">
      <header className="top-banner">
        <div className="banner-content">
          <h1>PVenture Website Design Questionnaire</h1>
          <p className="subtitle">Please fill out this form carefully to help us understand your website needs and business goals.</p>
        </div>
      </header>

      <main className="container">
        <Questionnaire />
      </main>

      <footer className="footer">Prepared By PVenture — Graphic Design | Branding | Printing | Website Design</footer>
    </div>
  )
}
