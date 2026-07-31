// Landing Page App - Vanilla JavaScript Implementation
function initApp() {
  const root = document.getElementById('root');

  if (!root) {
    console.error('Root element not found');
    return;
  }

  // Create the app structure
  const appContainer = document.createElement('div');
  appContainer.className = 'app-container';

  // Header
  const header = document.createElement('header');
  header.className = 'app-header';
  const title = document.createElement('h1');
  title.className = 'app-title';
  title.textContent = 'AgentPlatform';
  header.appendChild(title);

  // Main content
  const main = document.createElement('main');
  main.className = 'app-main';

  const section = document.createElement('section');
  section.className = 'landing-section';

  const heading = document.createElement('h2');
  heading.className = 'welcome-heading';
  heading.textContent = 'Welcome to AgentPlatform';

  const message = document.createElement('p');
  message.className = 'welcome-message';
  message.textContent = 'Your gateway to a world of intelligent agents designed to help you achieve more.';

  const description = document.createElement('p');
  description.className = 'platform-description';
  description.textContent = 'AgentPlatform is a modern, welcoming environment where agents work together to deliver exceptional results. Get started today and experience the future of automation.';

  section.appendChild(heading);
  section.appendChild(message);
  section.appendChild(description);
  main.appendChild(section);

  // Footer
  const footer = document.createElement('footer');
  footer.className = 'app-footer';
  const footerText = document.createElement('p');
  footerText.textContent = '© 2024 AgentPlatform. All rights reserved.';
  footer.appendChild(footerText);

  // Assemble the app
  appContainer.appendChild(header);
  appContainer.appendChild(main);
  appContainer.appendChild(footer);

  // Mount to root
  root.appendChild(appContainer);
}

// Initialize the app when the DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
