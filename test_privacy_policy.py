#!/usr/bin/env python3
"""
Privacy Policy Test Suite
Tests for the AgentPlatform Privacy Policy page implementation (OPS-19)
"""

import os
import sys
import re
from pathlib import Path

class TestRunner:
    def __init__(self):
        self.passed = 0
        self.failed = 0
        self.tests = []
        self.base_dir = Path(__file__).parent

    def test(self, description):
        def decorator(func):
            def wrapper():
                try:
                    func()
                    print(f"✓ {description}")
                    self.passed += 1
                except AssertionError as e:
                    print(f"✗ {description}")
                    print(f"  {str(e)}")
                    self.failed += 1
            self.tests.append(wrapper)
            return func
        return decorator

    def assert_true(self, condition, message):
        if not condition:
            raise AssertionError(message)

    def assert_in(self, needle, haystack, message):
        if needle not in haystack:
            raise AssertionError(message)

    def assert_not_in(self, needle, haystack, message):
        if needle in haystack:
            raise AssertionError(message)

    def read_file(self, *path_parts):
        path = self.base_dir.joinpath(*path_parts)
        if not path.exists():
            raise AssertionError(f"File not found: {path}")
        with open(path, 'r') as f:
            return f.read()

    def run_all(self):
        print("Running Privacy Policy Tests...\n")
        for test in self.tests:
            test()

        print(f"\n{'='*50}")
        print(f"Tests passed: {self.passed}")
        print(f"Tests failed: {self.failed}")
        print(f"Total tests: {len(self.tests)}")
        print(f"{'='*50}\n")

        return self.failed == 0


runner = TestRunner()


@runner.test('PrivacyPolicy.jsx component file exists')
def test_privacy_policy_component():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('export default function PrivacyPolicy', content,
                     'PrivacyPolicy.jsx should export default PrivacyPolicy component')


@runner.test('PrivacyPolicy.css stylesheet exists')
def test_privacy_policy_css():
    content = runner.read_file('src', 'PrivacyPolicy.css')
    runner.assert_in('.privacy-policy-container', content,
                     'PrivacyPolicy.css should contain .privacy-policy-container style')


@runner.test('PrivacyPolicy.test.jsx test file exists')
def test_privacy_policy_tests():
    content = runner.read_file('src', 'PrivacyPolicy.test.jsx')
    runner.assert_in("describe('Privacy Policy Component'", content,
                     'PrivacyPolicy.test.jsx should contain test suite')


@runner.test('PrivacyPolicy component contains required sections')
def test_privacy_policy_sections():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    sections = [
        '1. Introduction',
        '2. Information We Collect',
        '3. Use of Your Information',
        '4. Data Protection',
        '5. Your Rights and Choices',
        '6. Third-Party Sharing',
        '7. GDPR and CCPA Compliance',
        '8. Cookies and Tracking Technologies',
        '9. Data Retention',
        '10. Changes to This Privacy Policy',
        '11. Contact Us'
    ]
    for section in sections:
        runner.assert_in(section, content,
                         f'PrivacyPolicy should contain "{section}" section')


@runner.test('Privacy Policy component has proper structure')
def test_privacy_policy_structure():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('<div className="privacy-policy-container">', content,
                     'Should have privacy-policy-container div')
    runner.assert_in('<h2 className="privacy-policy-title">', content,
                     'Should have privacy-policy-title h2')
    runner.assert_in('Privacy Policy', content,
                     'Should display Privacy Policy title')


@runner.test('App.jsx imports PrivacyPolicy component')
def test_app_imports_privacy_policy():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in("import PrivacyPolicy from './PrivacyPolicy'", content,
                     'App.jsx should import PrivacyPolicy component')


@runner.test('App.jsx renders PrivacyPolicy when currentPage is privacy')
def test_app_renders_privacy_policy():
    content = runner.read_file('src', 'App.jsx')
    # Check that PrivacyPolicy component is rendered (via final else clause or explicit check)
    runner.assert_in('<PrivacyPolicy />', content,
                     'App.jsx should render PrivacyPolicy component')
    # Verify that privacy navigation is set via footer link
    runner.assert_in("setCurrentPage('privacy')", content,
                     'App.jsx should have privacy page navigation')


@runner.test('Footer contains Privacy Policy link')
def test_footer_has_privacy_link():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in('Privacy Policy', content,
                     'App.jsx should have Privacy Policy text')
    runner.assert_in("onClick={() => setCurrentPage('privacy')", content,
                     'Privacy link should navigate to privacy page')


@runner.test('App.css has footer styling for Privacy Policy link')
def test_app_css_footer_styles():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('.footer-content', content,
                     'App.css should have .footer-content style')
    runner.assert_in('.footer-link', content,
                     'App.css should have .footer-link style')


@runner.test('PrivacyPolicy component includes GDPR information')
def test_privacy_policy_gdpr():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('GDPR', content,
                     'Should mention GDPR')
    runner.assert_in('General Data Protection Regulation', content,
                     'Should mention General Data Protection Regulation')


@runner.test('PrivacyPolicy component includes CCPA information')
def test_privacy_policy_ccpa():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('CCPA', content,
                     'Should mention CCPA')
    runner.assert_in('California Consumer Privacy Act', content,
                     'Should mention California Consumer Privacy Act')


@runner.test('PrivacyPolicy includes data protection measures')
def test_privacy_policy_data_protection():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('encryption', content,
                     'Should mention encryption')
    runner.assert_in('access controls', content,
                     'Should mention access controls')


@runner.test('PrivacyPolicy includes user rights')
def test_privacy_policy_user_rights():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    rights = ['Right to Access', 'Right to Correction', 'Right to Deletion',
              'Right to Opt-Out', 'Data Portability']
    for right in rights:
        runner.assert_in(right, content,
                         f'Should mention "{right}"')


@runner.test('PrivacyPolicy includes contact information')
def test_privacy_policy_contact_info():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('privacy@agentplatform.com', content,
                     'Should include privacy email')
    runner.assert_in('Contact Us', content,
                     'Should have Contact Us section')


@runner.test('PrivacyPolicy.css includes responsive design')
def test_privacy_policy_responsive_css():
    content = runner.read_file('src', 'PrivacyPolicy.css')
    runner.assert_in('@media (max-width: 768px)', content,
                     'Should include tablet breakpoint')
    runner.assert_in('@media (max-width: 480px)', content,
                     'Should include mobile breakpoint')


@runner.test('PrivacyPolicy.css includes animations')
def test_privacy_policy_animations():
    content = runner.read_file('src', 'PrivacyPolicy.css')
    runner.assert_in('@keyframes fadeIn', content,
                     'Should include fadeIn animation')
    runner.assert_in('animation: fadeIn', content,
                     'Should apply fadeIn animation')


@runner.test('PrivacyPolicy has accessibility features')
def test_privacy_policy_accessibility():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('<h3 className="section-title">', content,
                     'Should use proper heading hierarchy')
    runner.assert_in('<section className="privacy-section">', content,
                     'Should use semantic section elements')


@runner.test('PrivacyPolicy component is properly styled')
def test_privacy_policy_styling():
    content = runner.read_file('src', 'PrivacyPolicy.css')
    classes = [
        '.privacy-policy-container',
        '.privacy-policy-title',
        '.privacy-policy-content',
        '.privacy-section',
        '.section-title',
        '.section-text',
        '.section-list',
        '.contact-info'
    ]
    for css_class in classes:
        runner.assert_in(css_class, content,
                         f'Should have style for {css_class}')


@runner.test('PrivacyPolicy includes Last Updated date')
def test_privacy_policy_last_updated():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    runner.assert_in('Last Updated', content,
                     'Should include Last Updated')
    runner.assert_in('August 10, 2024', content,
                     'Should include date of last update')


@runner.test('App.test.jsx includes Privacy Policy navigation tests')
def test_app_test_privacy_navigation():
    content = runner.read_file('src', 'App.test.jsx')
    runner.assert_in("'displays Privacy Policy link in footer'", content,
                     'App.test.jsx should test privacy link visibility')
    runner.assert_in("'navigates to Privacy Policy when footer link is clicked'", content,
                     'App.test.jsx should test privacy navigation')


@runner.test('App.test.jsx tests Privacy Policy accessibility')
def test_app_test_privacy_accessibility():
    content = runner.read_file('src', 'App.test.jsx')
    runner.assert_in("'Privacy Policy page is accessible via navigation'", content,
                     'Should test accessibility of privacy policy')
    runner.assert_in("'Privacy Policy page renders without errors'", content,
                     'Should test error-free rendering')


@runner.test('Privacy Policy page is mobile-responsive')
def test_privacy_policy_mobile_responsive():
    content = runner.read_file('src', 'PrivacyPolicy.css')
    # Check for responsive design patterns
    runner.assert_in('max-width: 900px', content,
                     'Should have max-width for container')
    runner.assert_in('@media', content,
                     'Should include media queries')
    # Check for flexible layouts
    runner.assert_in('flex-wrap:', content,
                     'Should use flexbox for responsiveness')


@runner.test('Footer link is properly styled and functional')
def test_footer_link_styling():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('.footer-link {', content,
                     'Should define .footer-link styles')
    runner.assert_in('cursor: pointer', content,
                     'Footer link should have pointer cursor')
    runner.assert_in('text-decoration: underline', content,
                     'Footer link should be underlined')


@runner.test('App component passes state to PrivacyPolicy correctly')
def test_app_state_management():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in('const [currentPage, setCurrentPage] = useState', content,
                     'App should use useState for page management')
    runner.assert_in("setCurrentPage('privacy')", content,
                     'Should be able to set privacy page state')


@runner.test('PrivacyPolicy content mentions data privacy compliance')
def test_privacy_compliance_mentions():
    content = runner.read_file('src', 'PrivacyPolicy.jsx')
    compliance_terms = ['privacy regulations', 'data protection', 'secure']
    for term in compliance_terms:
        runner.assert_in(term, content.lower(),
                         f'Should mention "{term}" for compliance')


if __name__ == '__main__':
    success = runner.run_all()
    sys.exit(0 if success else 1)
