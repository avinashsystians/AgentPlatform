import './App.css';

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">AgentPlatform</h1>
      </header>
      <main className="app-main">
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
        </section>
      </main>
      <footer className="app-footer">
        <p>&copy; 2024 AgentPlatform. All rights reserved.</p>
      </footer>
    </div>
  );
}
