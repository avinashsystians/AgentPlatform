import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

describe('Landing Page - App Component', () => {
  test('renders the landing page', () => {
    render(<App />);
    const appContainer = screen.getByRole('main');
    expect(appContainer).toBeInTheDocument();
  });

  test('displays the main title "AgentPlatform"', () => {
    render(<App />);
    const title = screen.getByText('AgentPlatform');
    expect(title).toBeInTheDocument();
    expect(title.tagName).toBe('H1');
  });

  test('displays the welcome heading', () => {
    render(<App />);
    const heading = screen.getByText('Welcome to AgentPlatform');
    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe('H2');
  });

  test('displays the welcome message', () => {
    render(<App />);
    const welcomeMsg = screen.getByText(
      /Your gateway to a world of intelligent agents/i
    );
    expect(welcomeMsg).toBeInTheDocument();
  });

  test('displays the platform description', () => {
    render(<App />);
    const description = screen.getByText(
      /AgentPlatform is a modern, welcoming environment/i
    );
    expect(description).toBeInTheDocument();
  });

  test('displays footer with copyright', () => {
    render(<App />);
    const footer = screen.getByText(/© 2024 AgentPlatform/i);
    expect(footer).toBeInTheDocument();
  });

  test('has proper semantic HTML structure', () => {
    render(<App />);
    const header = screen.getByRole('banner');
    const main = screen.getByRole('main');
    const contentinfo = screen.getByRole('contentinfo');

    expect(header).toBeInTheDocument();
    expect(main).toBeInTheDocument();
    expect(contentinfo).toBeInTheDocument();
  });

  test('landing section has proper styling classes', () => {
    const { container } = render(<App />);
    const landingSection = container.querySelector('.landing-section');
    expect(landingSection).toBeInTheDocument();
    expect(landingSection).toHaveClass('landing-section');
  });
});
