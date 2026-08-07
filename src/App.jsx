import { useState } from 'react';
import './App.css';
import UserInfoForm from './UserInfoForm';
import AboutUs from './AboutUs';

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">AgentPlatform</h1>
        <nav className="app-nav">
          <button
            onClick={() => {
              setShowForm(false);
              setShowAbout(false);
            }}
            className="nav-button"
          >
            Home
          </button>
          <button
            onClick={() => {
              setShowAbout(true);
              setShowForm(false);
            }}
            className="nav-button"
          >
            About Us
          </button>
        </nav>
      </header>
      <main className="app-main">
        {!showForm && !showAbout ? (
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
            <button
              onClick={() => setShowForm(true)}
              className="cta-button"
            >
              Get Started - Fill User Information
            </button>
          </section>
        ) : showAbout ? (
          <div className="page-wrapper">
            <button
              onClick={() => setShowAbout(false)}
              className="back-button"
            >
              ← Back to Home
            </button>
            <AboutUs />
          </div>
        ) : (
          <div className="form-page">
            <button
              onClick={() => setShowForm(false)}
              className="back-button"
            >
              ← Back to Home
            </button>
            <UserInfoForm />
          </div>
        )}
      </main>
      <footer className="app-footer">
        <p>&copy; 2024 AgentPlatform. All rights reserved.</p>
      </footer>
    </div>
  );
}
