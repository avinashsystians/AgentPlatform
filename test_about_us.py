#!/usr/bin/env python3
"""
About Us Page Test Suite
Tests for the AgentPlatform About Us page implementation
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

    def read_file(self, *path_parts):
        path = self.base_dir.joinpath(*path_parts)
        if not path.exists():
            raise AssertionError(f"File not found: {path}")
        with open(path, 'r') as f:
            return f.read()

    def run_all(self):
        print("Running About Us Page Tests...\n")
        for test in self.tests:
            test()

        total = self.passed + self.failed
        print(f"\n{'='*50}")
        print(f"Total: {total} | Passed: {self.passed} | Failed: {self.failed}")
        print(f"{'='*50}")

        return self.failed == 0

# Create test runner instance
runner = TestRunner()

# File existence tests
@runner.test("AboutUs.jsx component file exists")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_true(len(content) > 0, "AboutUs.jsx is empty")

@runner.test("AboutUs.css stylesheet exists")
def _():
    content = runner.read_file('src', 'AboutUs.css')
    runner.assert_true(len(content) > 0, "AboutUs.css is empty")

@runner.test("AboutUs.test.jsx test file exists")
def _():
    content = runner.read_file('src', 'AboutUs.test.jsx')
    runner.assert_true(len(content) > 0, "AboutUs.test.jsx is empty")

# Component structure tests
@runner.test("AboutUs component exports default function")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('export default function AboutUs', content,
                     "AboutUs component should export default function")

@runner.test("AboutUs component imports CSS file")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in("import './AboutUs.css'", content,
                     "AboutUs component should import AboutUs.css")

@runner.test("AboutUs component renders section with className about-us-section")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('className="about-us-section"', content,
                     "AboutUs should render a section with about-us-section class")

@runner.test("AboutUs component has about-us-heading element")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('About AgentPlatform', content,
                     "AboutUs component should have About AgentPlatform heading")
    runner.assert_in('className="about-us-heading"', content,
                     "Heading should have about-us-heading class")

# Mission section tests
@runner.test("AboutUs component has mission section")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('Our Mission', content,
                     "AboutUs component should have mission section")
    runner.assert_in('mission-card', content,
                     "Mission section should have mission-card class")

@runner.test("Mission section contains mission statement")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('empower organizations and individuals', content,
                     "Mission section should contain mission statement")

# What We Do section tests
@runner.test("AboutUs component has What We Do section")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('What We Do', content,
                     "AboutUs component should have What We Do section")
    runner.assert_in('what-we-do-card', content,
                     "What We Do section should have what-we-do-card class")

@runner.test("What We Do section contains platform description")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('comprehensive ecosystem', content,
                     "What We Do section should describe the platform")

# Benefits section tests
@runner.test("AboutUs component has Key Benefits section")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('Key Benefits', content,
                     "AboutUs component should have Key Benefits section")
    runner.assert_in('benefits-card', content,
                     "Benefits section should have benefits-card class")

@runner.test("Key Benefits section contains benefits list")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('Seamless agent orchestration', content,
                     "Benefits should list agent orchestration benefit")
    runner.assert_in('Enterprise-grade automation', content,
                     "Benefits should list automation benefit")
    runner.assert_in('Intuitive interface', content,
                     "Benefits should list interface benefit")

@runner.test("Benefits list has five items")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    # Count li tags in benefits-card section
    benefits_section = content.split('className="benefits-card"')[1].split('</div>')[0]
    li_count = benefits_section.count('<li>')
    runner.assert_true(li_count == 5, f"Benefits should have 5 items, found {li_count}")

# Features section tests
@runner.test("AboutUs component has Platform Features section")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('Platform Features', content,
                     "AboutUs component should have Platform Features section")
    runner.assert_in('features-card', content,
                     "Features section should have features-card class")

@runner.test("Platform Features section contains features list")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('Multi-agent collaboration', content,
                     "Features should list multi-agent collaboration feature")
    runner.assert_in('Advanced workflow automation', content,
                     "Features should list workflow automation feature")

@runner.test("Features list has five items")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    # Count li tags in features-card section
    features_section = content.split('className="features-card"')[1].split('</div>')[0]
    li_count = features_section.count('<li>')
    runner.assert_true(li_count == 5, f"Features should have 5 items, found {li_count}")

# Footer text tests
@runner.test("AboutUs component has footer text")
def _():
    content = runner.read_file('src', 'AboutUs.jsx')
    runner.assert_in('Join thousands of organizations', content,
                     "AboutUs component should have footer text")

# CSS styling tests
@runner.test("AboutUs.css has about-us-section class")
def _():
    content = runner.read_file('src', 'AboutUs.css')
    runner.assert_in('.about-us-section', content,
                     "CSS should define about-us-section class")

@runner.test("AboutUs.css has about-us-heading class")
def _():
    content = runner.read_file('src', 'AboutUs.css')
    runner.assert_in('.about-us-heading', content,
                     "CSS should define about-us-heading class")

@runner.test("AboutUs.css has card styling classes")
def _():
    content = runner.read_file('src', 'AboutUs.css')
    runner.assert_in('.mission-card', content,
                     "CSS should define mission-card class")
    runner.assert_in('.what-we-do-card', content,
                     "CSS should define what-we-do-card class")
    runner.assert_in('.benefits-card', content,
                     "CSS should define benefits-card class")
    runner.assert_in('.features-card', content,
                     "CSS should define features-card class")

@runner.test("AboutUs.css includes responsive design for mobile")
def _():
    content = runner.read_file('src', 'AboutUs.css')
    runner.assert_in('@media (max-width: 768px)', content,
                     "CSS should have tablet responsive design")
    runner.assert_in('@media (max-width: 480px)', content,
                     "CSS should have mobile responsive design")

# App.jsx integration tests
@runner.test("App.jsx imports AboutUs component")
def _():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in("import AboutUs from './AboutUs'", content,
                     "App.jsx should import AboutUs component")

@runner.test("App.jsx has showAbout state")
def _():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in('showAbout', content,
                     "App.jsx should have showAbout state variable")

@runner.test("App.jsx has navigation component")
def _():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in('app-nav', content,
                     "App.jsx should have navigation bar")
    runner.assert_in('Home', content,
                     "Navigation should have Home button")
    runner.assert_in('About Us', content,
                     "Navigation should have About Us button")

@runner.test("App.jsx renders AboutUs component when showAbout is true")
def _():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in('showAbout ?', content,
                     "App.jsx should conditionally render AboutUs")
    runner.assert_in('<AboutUs />', content,
                     "App.jsx should render AboutUs component")

@runner.test("App.jsx has About Us button with navigation handler")
def _():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in('setShowAbout(true)', content,
                     "App.jsx should set showAbout to true on About Us button click")
    runner.assert_in('setShowForm(false)', content,
                     "App.jsx should set showForm to false when navigating to About Us")

@runner.test("App.jsx has Home button that resets both states")
def _():
    content = runner.read_file('src', 'App.jsx')
    runner.assert_in('setShowForm(false)', content,
                     "Home button should set showForm to false")
    runner.assert_in('setShowAbout(false)', content,
                     "Home button should set showAbout to false")

@runner.test("App.jsx has back button for About Us page")
def _():
    content = runner.read_file('src', 'App.jsx')
    # Check that there's a back button when showAbout is true
    runner.assert_in('Back to Home', content,
                     "App.jsx should have back button")

# App.css styling tests
@runner.test("App.css has app-nav class for navigation styling")
def _():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('.app-nav', content,
                     "App.css should define app-nav class")

@runner.test("App.css has nav-button class for navigation buttons")
def _():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('.nav-button', content,
                     "App.css should define nav-button class")

@runner.test("App.css has page-wrapper class for About Us page layout")
def _():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('.page-wrapper', content,
                     "App.css should define page-wrapper class")

# Test file quality tests
@runner.test("AboutUs.test.jsx includes comprehensive component tests")
def _():
    content = runner.read_file('src', 'AboutUs.test.jsx')
    runner.assert_in('describe', content,
                     "Test file should use describe blocks")
    runner.assert_in('test', content,
                     "Test file should include test cases")

@runner.test("AboutUs.test.jsx tests rendering of main heading")
def _():
    content = runner.read_file('src', 'AboutUs.test.jsx')
    runner.assert_in('About AgentPlatform', content,
                     "Tests should verify main heading is rendered")

@runner.test("AboutUs.test.jsx tests mission section")
def _():
    content = runner.read_file('src', 'AboutUs.test.jsx')
    runner.assert_in('Our Mission', content,
                     "Tests should verify mission section")

@runner.test("AboutUs.test.jsx tests benefits section")
def _():
    content = runner.read_file('src', 'AboutUs.test.jsx')
    runner.assert_in('Key Benefits', content,
                     "Tests should verify benefits section")

@runner.test("AboutUs.test.jsx tests features section")
def _():
    content = runner.read_file('src', 'AboutUs.test.jsx')
    runner.assert_in('Platform Features', content,
                     "Tests should verify features section")

# App.test.jsx integration tests
@runner.test("App.test.jsx includes tests for About Us navigation")
def _():
    content = runner.read_file('src', 'App.test.jsx')
    runner.assert_in('About Us', content,
                     "App tests should verify About Us functionality")

@runner.test("App.test.jsx tests About Us button click")
def _():
    content = runner.read_file('src', 'App.test.jsx')
    runner.assert_in('displays About Us page', content,
                     "App tests should verify About Us page displays")

@runner.test("App.test.jsx tests navigation to About Us from home")
def _():
    content = runner.read_file('src', 'App.test.jsx')
    runner.assert_in('About AgentPlatform', content,
                     "App tests should verify About Us content appears")

# Run all tests
if __name__ == '__main__':
    success = runner.run_all()
    sys.exit(0 if success else 1)
