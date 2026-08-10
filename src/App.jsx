import { useState } from 'react';
import './App.css';
import UserInfoForm from './UserInfoForm';
import ContactUs from './ContactUs';
import PrivacyPolicy from './PrivacyPolicy';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">AgentPlatform</h1>
      </header>
      <main className="app-main">
        {currentPage === 'home' ? (
          <section className="landing-section">
            <h2 className="welcome-heading">Welcome to AgentPlatform</h2>
            <p className="welcome-message">
              Your gateway to a world of intelligent agents designed to help you
              achieve more.
            </p>
            <p className="platform-description">
              AgentPlatform is a modern, welcoming environment where agents work
              together to deliver exceptional results. Get started today and
              experience the future of automation.
            </p>
            <div className="button-group">
              <button
                onClick={() => setCurrentPage('form')}
                className="cta-button"
              >
                Get Started - Fill User Information
              </button>
              <button
                onClick={() => setCurrentPage('contact')}
                className="cta-button secondary"
              >
                Contact Us
              </button>
            </div>
          </section>
        ) : currentPage === 'form' ? (
          <div className="form-page">
            <button
              onClick={() => setCurrentPage('home')}
              className="back-button"
            >
              ← Back to Home
            </button>
            <UserInfoForm />
          </div>
        ) : currentPage === 'contact' ? (
          <div className="form-page">
            <button
              onClick={() => setCurrentPage('home')}
              className="back-button"
            >
              ← Back to Home
            </button>
            <ContactUs />
          </div>
        ) : (
          <div className="form-page">
            <button
              onClick={() => setCurrentPage('home')}
              className="back-button"
            >
              ← Back to Home
            </button>
            <PrivacyPolicy />
          </div>
        )}
      </main>
      <footer className="app-footer">
        <div className="footer-content">
          <p>&copy; 2024 AgentPlatform. All rights reserved.</p>
          <button
            onClick={() => setCurrentPage('privacy')}
            className="footer-link"
          >
            Privacy Policy
          </button>
        </div>
      </footer>
    </div>
  );
}
