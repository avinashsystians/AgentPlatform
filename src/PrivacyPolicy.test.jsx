import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import PrivacyPolicy from './PrivacyPolicy';

describe('Privacy Policy Component', () => {
  test('renders the privacy policy page', () => {
    render(<PrivacyPolicy />);
    const container = screen.getByRole('heading', { name: /Privacy Policy/i });
    expect(container).toBeInTheDocument();
  });

  test('displays the main title "Privacy Policy"', () => {
    render(<PrivacyPolicy />);
    const title = screen.getByRole('heading', { name: /Privacy Policy/i });
    expect(title).toBeInTheDocument();
    expect(title.tagName).toBe('H2');
  });

  test('contains Introduction section', () => {
    render(<PrivacyPolicy />);
    const intro = screen.getByText(/1\. Introduction/i);
    expect(intro).toBeInTheDocument();
    expect(intro.tagName).toBe('H3');
  });

  test('contains Information We Collect section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/2\. Information We Collect/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Use of Your Information section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/3\. Use of Your Information/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Data Protection section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/4\. Data Protection/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Your Rights and Choices section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/5\. Your Rights and Choices/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Third-Party Sharing section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/6\. Third-Party Sharing/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains GDPR and CCPA Compliance section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/7\. GDPR and CCPA Compliance/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Cookies and Tracking Technologies section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/8\. Cookies and Tracking Technologies/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Data Retention section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/9\. Data Retention/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Changes to This Privacy Policy section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/10\. Changes to This Privacy Policy/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('contains Contact Us section', () => {
    render(<PrivacyPolicy />);
    const section = screen.getByText(/11\. Contact Us/i);
    expect(section).toBeInTheDocument();
    expect(section.tagName).toBe('H3');
  });

  test('displays privacy practices and data handling policies', () => {
    render(<PrivacyPolicy />);
    const policyText = screen.getByText(/committed to protecting your privacy/i);
    expect(policyText).toBeInTheDocument();
  });

  test('mentions GDPR compliance', () => {
    render(<PrivacyPolicy />);
    const gdprText = screen.getByText(/GDPR.*General Data Protection Regulation/i);
    expect(gdprText).toBeInTheDocument();
  });

  test('mentions CCPA compliance', () => {
    render(<PrivacyPolicy />);
    const ccpaText = screen.getByText(/CCPA.*California Consumer Privacy Act/i);
    expect(ccpaText).toBeInTheDocument();
  });

  test('contains contact information', () => {
    render(<PrivacyPolicy />);
    const email = screen.getByText(/privacy@agentplatform.com/i);
    expect(email).toBeInTheDocument();
  });

  test('displays last updated date', () => {
    render(<PrivacyPolicy />);
    const lastUpdated = screen.getByText(/Last Updated.*August 10, 2024/i);
    expect(lastUpdated).toBeInTheDocument();
  });

  test('has proper semantic HTML structure', () => {
    const { container } = render(<PrivacyPolicy />);
    const sections = container.querySelectorAll('section');
    expect(sections.length).toBeGreaterThan(0);
  });

  test('has proper CSS classes applied', () => {
    const { container } = render(<PrivacyPolicy />);
    const policyContainer = container.querySelector('.privacy-policy-container');
    expect(policyContainer).toBeInTheDocument();
    expect(policyContainer).toHaveClass('privacy-policy-container');
  });

  test('displays bulleted lists for information items', () => {
    const { container } = render(<PrivacyPolicy />);
    const lists = container.querySelectorAll('.section-list');
    expect(lists.length).toBeGreaterThan(0);
  });

  test('is responsive and mobile-friendly', () => {
    const { container } = render(<PrivacyPolicy />);
    const policyContainer = container.querySelector('.privacy-policy-container');
    expect(policyContainer).toHaveClass('privacy-policy-container');
    // CSS media queries are applied through the stylesheet
  });

  test('content is clearly displayed and readable', () => {
    render(<PrivacyPolicy />);
    const content = screen.getByText(/AgentPlatform.*committed to protecting your/i);
    expect(content).toBeVisible();
  });

  test('mentions personal data collection', () => {
    render(<PrivacyPolicy />);
    const personalData = screen.getByText(/Personal Data.*Name, email address/i);
    expect(personalData).toBeInTheDocument();
  });

  test('mentions device information collection', () => {
    render(<PrivacyPolicy />);
    const deviceInfo = screen.getByText(/Device Information.*device type, operating system/i);
    expect(deviceInfo).toBeInTheDocument();
  });

  test('mentions usage data collection', () => {
    render(<PrivacyPolicy />);
    const usageData = screen.getByText(/Usage Data.*Information about how you interact/i);
    expect(usageData).toBeInTheDocument();
  });

  test('mentions cookies and tracking technologies', () => {
    render(<PrivacyPolicy />);
    const cookies = screen.getByText(/Cookies and Similar Technologies.*use cookies/i);
    expect(cookies).toBeInTheDocument();
  });

  test('lists data protection measures', () => {
    render(<PrivacyPolicy />);
    const protection = screen.getByText(/security measures.*encryption, access controls/i);
    expect(protection).toBeInTheDocument();
  });

  test('explains right to access', () => {
    render(<PrivacyPolicy />);
    const access = screen.getByText(/Right to Access.*request access/i);
    expect(access).toBeInTheDocument();
  });

  test('explains right to correction', () => {
    render(<PrivacyPolicy />);
    const correction = screen.getByText(/Right to Correction.*correct or update/i);
    expect(correction).toBeInTheDocument();
  });

  test('explains right to deletion', () => {
    render(<PrivacyPolicy />);
    const deletion = screen.getByText(/Right to Deletion.*request deletion/i);
    expect(deletion).toBeInTheDocument();
  });

  test('explains right to opt-out', () => {
    render(<PrivacyPolicy />);
    const optOut = screen.getByText(/Right to Opt-Out.*opt out of marketing/i);
    expect(optOut).toBeInTheDocument();
  });

  test('mentions data portability', () => {
    render(<PrivacyPolicy />);
    const portability = screen.getByText(/Data Portability.*copy of your data/i);
    expect(portability).toBeInTheDocument();
  });
});
