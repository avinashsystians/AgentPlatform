import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AboutUs from './AboutUs';

describe('AboutUs Component', () => {
  test('renders the About Us heading', () => {
    render(<AboutUs />);
    const heading = screen.getByText('About AgentPlatform');
    expect(heading).toBeInTheDocument();
    expect(heading.tagName).toBe('H2');
  });

  test('renders the mission section', () => {
    render(<AboutUs />);
    const missionTitle = screen.getByText('Our Mission');
    expect(missionTitle).toBeInTheDocument();
    expect(missionTitle.tagName).toBe('H3');

    const missionText = screen.getByText(
      /To empower organizations and individuals/i
    );
    expect(missionText).toBeInTheDocument();
  });

  test('renders the What We Do section', () => {
    render(<AboutUs />);
    const whatWeDoTitle = screen.getByText('What We Do');
    expect(whatWeDoTitle).toBeInTheDocument();
    expect(whatWeDoTitle.tagName).toBe('H3');

    const whatWeDoText = screen.getByText(
      /AgentPlatform is a comprehensive ecosystem/i
    );
    expect(whatWeDoText).toBeInTheDocument();
  });

  test('renders the Key Benefits section with list items', () => {
    render(<AboutUs />);
    const benefitsTitle = screen.getByText('Key Benefits');
    expect(benefitsTitle).toBeInTheDocument();

    const benefits = [
      /Seamless agent orchestration/i,
      /Enterprise-grade automation/i,
      /Intuitive interface/i,
      /Scalable infrastructure/i,
      /Real-time monitoring/i,
    ];

    benefits.forEach((benefit) => {
      const item = screen.getByText(benefit);
      expect(item).toBeInTheDocument();
    });
  });

  test('renders the Platform Features section with list items', () => {
    render(<AboutUs />);
    const featuresTitle = screen.getByText('Platform Features');
    expect(featuresTitle).toBeInTheDocument();

    const features = [
      /Multi-agent collaboration/i,
      /Advanced workflow automation/i,
      /Comprehensive API ecosystem/i,
      /Built-in security and compliance/i,
      /Detailed analytics and reporting/i,
    ];

    features.forEach((feature) => {
      const item = screen.getByText(feature);
      expect(item).toBeInTheDocument();
    });
  });

  test('renders the footer text', () => {
    render(<AboutUs />);
    const footerText = screen.getByText(
      /Join thousands of organizations/i
    );
    expect(footerText).toBeInTheDocument();
  });

  test('renders all section cards with proper styling classes', () => {
    const { container } = render(<AboutUs />);
    const missionCard = container.querySelector('.mission-card');
    const whatWeDoCard = container.querySelector('.what-we-do-card');
    const benefitsCard = container.querySelector('.benefits-card');
    const featuresCard = container.querySelector('.features-card');

    expect(missionCard).toBeInTheDocument();
    expect(whatWeDoCard).toBeInTheDocument();
    expect(benefitsCard).toBeInTheDocument();
    expect(featuresCard).toBeInTheDocument();
  });

  test('renders benefits list with proper structure', () => {
    const { container } = render(<AboutUs />);
    const benefitsList = container.querySelector('.benefits-list');
    const listItems = benefitsList.querySelectorAll('li');

    expect(benefitsList).toBeInTheDocument();
    expect(listItems.length).toBe(5);
  });

  test('renders features list with proper structure', () => {
    const { container } = render(<AboutUs />);
    const featuresList = container.querySelector('.features-list');
    const listItems = featuresList.querySelectorAll('li');

    expect(featuresList).toBeInTheDocument();
    expect(listItems.length).toBe(5);
  });

  test('has proper semantic HTML structure', () => {
    render(<AboutUs />);
    const section = screen.getByRole('region');
    expect(section).toBeInTheDocument();
  });

  test('all section titles have proper heading level', () => {
    render(<AboutUs />);
    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings.length).toBe(4);
    expect(headings[0]).toHaveTextContent('Our Mission');
    expect(headings[1]).toHaveTextContent('What We Do');
    expect(headings[2]).toHaveTextContent('Key Benefits');
    expect(headings[3]).toHaveTextContent('Platform Features');
  });

  test('renders about us section with proper styling classes', () => {
    const { container } = render(<AboutUs />);
    const aboutUsSection = container.querySelector('.about-us-section');
    const aboutUsContainer = container.querySelector('.about-us-container');
    const aboutUsContent = container.querySelector('.about-us-content');

    expect(aboutUsSection).toBeInTheDocument();
    expect(aboutUsContainer).toBeInTheDocument();
    expect(aboutUsContent).toBeInTheDocument();
  });
});
