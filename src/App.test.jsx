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

  test('displays Contact Us button on landing page', () => {
    render(<App />);
    const contactButton = screen.getByRole('button', { name: /Contact Us/ });
    expect(contactButton).toBeInTheDocument();
  });

  test('navigates to Contact Us page when Contact Us button is clicked', async () => {
    render(<App />);
    const contactButton = screen.getByRole('button', { name: /Contact Us/ });
    await userEvent.click(contactButton);

    expect(screen.getByText('Contact Us')).toBeInTheDocument();
  });

  test('returns to landing page from Contact Us when back button is clicked', async () => {
    render(<App />);
    const contactButton = screen.getByRole('button', { name: /Contact Us/ });
    await userEvent.click(contactButton);

    const backButton = screen.getByRole('button', { name: /Back to Home/ });
    await userEvent.click(backButton);

    expect(screen.getByText('Welcome to AgentPlatform')).toBeInTheDocument();
    expect(screen.queryByText('Contact Us')).not.toBeInTheDocument();
  });

  test('has two CTA buttons on landing page', () => {
    render(<App />);
    const buttons = screen.getAllByRole('button', { name: /Get Started|Contact Us/ });
    expect(buttons).toHaveLength(2);
  });

  test('displays Privacy Policy link in footer', () => {
    render(<App />);
    const privacyLink = screen.getByRole('button', { name: /Privacy Policy/ });
    expect(privacyLink).toBeInTheDocument();
  });

  test('navigates to Privacy Policy when footer link is clicked', async () => {
    render(<App />);
    const privacyLink = screen.getByRole('button', { name: /Privacy Policy/ });
    await userEvent.click(privacyLink);

    expect(screen.getByText(/Privacy Policy/)).toBeInTheDocument();
  });

  test('returns to landing page from Privacy Policy when back button is clicked', async () => {
    render(<App />);
    const privacyLink = screen.getByRole('button', { name: /Privacy Policy/ });
    await userEvent.click(privacyLink);

    const backButton = screen.getByRole('button', { name: /Back to Home/ });
    await userEvent.click(backButton);

    expect(screen.getByText('Welcome to AgentPlatform')).toBeInTheDocument();
  });

  test('Privacy Policy page renders without errors', async () => {
    render(<App />);
    const privacyLink = screen.getByRole('button', { name: /Privacy Policy/ });
    await userEvent.click(privacyLink);

    const title = screen.getByRole('heading', { name: /Privacy Policy/ });
    expect(title).toBeInTheDocument();
  });

  test('Privacy Policy page is accessible via navigation', async () => {
    render(<App />);
    const privacyLink = screen.getByRole('button', { name: /Privacy Policy/ });
    expect(privacyLink).toBeVisible();
    expect(privacyLink).toBeInTheDocument();
  });

  test('Privacy Policy page content is displayed and readable', async () => {
    render(<App />);
    const privacyLink = screen.getByRole('button', { name: /Privacy Policy/ });
    await userEvent.click(privacyLink);

    const content = screen.getByText(/committed to protecting your privacy/i);
    expect(content).toBeVisible();
  });

  test('footer contains copyright and privacy link', () => {
    render(<App />);
    const copyright = screen.getByText(/© 2024 AgentPlatform/i);
    const privacyLink = screen.getByRole('button', { name: /Privacy Policy/ });

    expect(copyright).toBeInTheDocument();
    expect(privacyLink).toBeInTheDocument();
  });
});
