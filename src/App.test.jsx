import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

  test('renders CTA button to navigate to form', () => {
    render(<App />);
    const ctaButton = screen.getByRole('button', { name: /Get Started/ });
    expect(ctaButton).toBeInTheDocument();
  });

  test('displays user form when CTA button is clicked', async () => {
    render(<App />);
    const ctaButton = screen.getByRole('button', { name: /Get Started/ });
    await userEvent.click(ctaButton);

    expect(screen.getByText('User Information Form')).toBeInTheDocument();
  });

  test('shows back button when form is displayed', async () => {
    render(<App />);
    const ctaButton = screen.getByRole('button', { name: /Get Started/ });
    await userEvent.click(ctaButton);

    const backButton = screen.getByRole('button', { name: /Back to Home/ });
    expect(backButton).toBeInTheDocument();
  });

  test('returns to landing page when back button is clicked', async () => {
    render(<App />);
    const ctaButton = screen.getByRole('button', { name: /Get Started/ });
    await userEvent.click(ctaButton);

    const backButton = screen.getByRole('button', { name: /Back to Home/ });
    await userEvent.click(backButton);

    expect(screen.getByText('Welcome to AgentPlatform')).toBeInTheDocument();
    expect(screen.queryByText('User Information Form')).not.toBeInTheDocument();
  });

  test('renders navigation with Home and About Us links', () => {
    render(<App />);
    const homeButton = screen.getByRole('button', { name: /Home/ });
    const aboutUsButton = screen.getByRole('button', { name: /About Us/ });

    expect(homeButton).toBeInTheDocument();
    expect(aboutUsButton).toBeInTheDocument();
  });

  test('displays About Us page when About Us button is clicked', async () => {
    render(<App />);
    const aboutUsButton = screen.getByRole('button', { name: /About Us/ });
    await userEvent.click(aboutUsButton);

    expect(screen.getByText('About AgentPlatform')).toBeInTheDocument();
    expect(screen.queryByText('Welcome to AgentPlatform')).not.toBeInTheDocument();
  });

  test('returns to home when Home button is clicked from About Us page', async () => {
    render(<App />);
    const aboutUsButton = screen.getByRole('button', { name: /About Us/ });
    await userEvent.click(aboutUsButton);

    const homeButton = screen.getAllByRole('button', { name: /Home/ })[1];
    await userEvent.click(homeButton);

    expect(screen.getByText('Welcome to AgentPlatform')).toBeInTheDocument();
    expect(screen.queryByText('About AgentPlatform')).not.toBeInTheDocument();
  });

  test('shows back button when About Us page is displayed', async () => {
    render(<App />);
    const aboutUsButton = screen.getByRole('button', { name: /About Us/ });
    await userEvent.click(aboutUsButton);

    const backButton = screen.getByRole('button', { name: /Back to Home/ });
    expect(backButton).toBeInTheDocument();
  });

  test('returns to landing page when back button is clicked from About Us', async () => {
    render(<App />);
    const aboutUsButton = screen.getByRole('button', { name: /About Us/ });
    await userEvent.click(aboutUsButton);

    const backButton = screen.getByRole('button', { name: /Back to Home/ });
    await userEvent.click(backButton);

    expect(screen.getByText('Welcome to AgentPlatform')).toBeInTheDocument();
    expect(screen.queryByText('About AgentPlatform')).not.toBeInTheDocument();
  });

  test('hides About Us content when navigating to form', async () => {
    render(<App />);
    const aboutUsButton = screen.getByRole('button', { name: /About Us/ });
    await userEvent.click(aboutUsButton);

    expect(screen.getByText('About AgentPlatform')).toBeInTheDocument();

    const backButton = screen.getByRole('button', { name: /Back to Home/ });
    await userEvent.click(backButton);

    const ctaButton = screen.getByRole('button', { name: /Get Started/ });
    await userEvent.click(ctaButton);

    expect(screen.queryByText('About AgentPlatform')).not.toBeInTheDocument();
    expect(screen.getByText('User Information Form')).toBeInTheDocument();
  });
});
