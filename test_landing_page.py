#!/usr/bin/env python3
"""
Landing Page Test Suite
Tests for the AgentPlatform landing page implementation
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
        print("Running Landing Page Tests...\n")
        for test in self.tests:
            test()
        self.print_summary()
        return 0 if self.failed == 0 else 1

    def print_summary(self):
        total = self.passed + self.failed
        print(f"\n{'='*50}")
        print(f"Tests passed: {self.passed}")
        print(f"Tests failed: {self.failed}")
        print(f"Total tests: {total}")
        print(f"{'='*50}\n")


runner = TestRunner()


@runner.test("Landing page HTML file exists")
def test_html_exists():
    content = runner.read_file('public', 'index.html')
    runner.assert_true(len(content) > 0, "HTML file should not be empty")


@runner.test("CSS file exists")
def test_css_exists():
    content = runner.read_file('src', 'App.css')
    runner.assert_true(len(content) > 0, "CSS file should not be empty")


@runner.test("JavaScript file exists")
def test_js_exists():
    content = runner.read_file('src', 'index.js')
    runner.assert_true(len(content) > 0, "JavaScript file should not be empty")


@runner.test("HTML contains required meta viewport tag")
def test_viewport_meta():
    content = runner.read_file('public', 'index.html')
    runner.assert_in('viewport', content,
                     "HTML should have viewport meta tag for responsiveness")


@runner.test("HTML contains root div")
def test_root_div():
    content = runner.read_file('public', 'index.html')
    runner.assert_in('id="root"', content,
                     "HTML should have root div element")


@runner.test("HTML has proper doctype and language")
def test_html_structure():
    content = runner.read_file('public', 'index.html')
    runner.assert_in('<!DOCTYPE html>', content,
                     "Should have HTML5 doctype")
    runner.assert_in('lang="en"', content,
                     "Should have language attribute")


@runner.test("CSS includes gradient background")
def test_css_gradient():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('linear-gradient', content,
                     "CSS should include gradient background")


@runner.test("CSS includes responsive breakpoints")
def test_css_responsive():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('@media', content,
                     "CSS should include media queries for responsiveness")


@runner.test("CSS has tablet breakpoint at 768px")
def test_css_tablet_breakpoint():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('max-width: 768px', content,
                     "CSS should include tablet breakpoint")


@runner.test("CSS has mobile breakpoint at 480px")
def test_css_mobile_breakpoint():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('max-width: 480px', content,
                     "CSS should include mobile breakpoint")


@runner.test("JavaScript initializes app on DOM ready")
def test_js_init():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('DOMContentLoaded', content,
                     "JavaScript should handle DOMContentLoaded")
    runner.assert_in('initApp', content,
                     "JavaScript should have initApp function")


@runner.test("JavaScript creates main app container")
def test_js_container():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('app-container', content,
                     "JavaScript should create app-container element")


@runner.test("JavaScript creates header with title")
def test_js_header():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('AgentPlatform', content,
                     "JavaScript should include AgentPlatform title")
    runner.assert_in('app-header', content,
                     "JavaScript should create app-header element")


@runner.test("JavaScript creates welcome section")
def test_js_welcome_section():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('landing-section', content,
                     "JavaScript should create landing-section element")
    runner.assert_in('Welcome to AgentPlatform', content,
                     "JavaScript should display welcome heading")


@runner.test("JavaScript creates main content area")
def test_js_main():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('app-main', content,
                     "JavaScript should create app-main element")


@runner.test("JavaScript creates footer")
def test_js_footer():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('app-footer', content,
                     "JavaScript should create app-footer element")
    runner.assert_in('© 2024 AgentPlatform', content,
                     "JavaScript should include copyright notice")


@runner.test("Welcome message is present in JavaScript")
def test_welcome_message():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('Your gateway to a world of intelligent agents', content,
                     "JavaScript should include welcome message")


@runner.test("Platform description is present in JavaScript")
def test_platform_description():
    content = runner.read_file('src', 'index.js')
    runner.assert_in('AgentPlatform is a modern, welcoming environment', content,
                     "JavaScript should include platform description")


@runner.test("CSS includes animations")
def test_css_animations():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('@keyframes fadeIn', content,
                     "CSS should include fadeIn animation")
    runner.assert_in('animation:', content,
                     "CSS should apply animation to elements")


@runner.test("HTML title is descriptive")
def test_html_title():
    content = runner.read_file('public', 'index.html')
    runner.assert_in('<title>AgentPlatform</title>', content,
                     "HTML should have a descriptive title")


@runner.test("HTML has meta description")
def test_html_meta_description():
    content = runner.read_file('public', 'index.html')
    runner.assert_in('meta', content.lower(),
                     "HTML should have meta tags for SEO")
    runner.assert_in('AgentPlatform', content,
                     "Meta description should mention AgentPlatform")


@runner.test("CSS has proper box-sizing reset")
def test_css_box_sizing():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('box-sizing: border-box', content,
                     "CSS should reset box-sizing for all elements")


@runner.test("CSS sets proper font family")
def test_css_font():
    content = runner.read_file('src', 'App.css')
    runner.assert_in('font-family:', content,
                     "CSS should define font-family")


@runner.test("Semantic HTML: uses main element")
def test_semantic_main():
    content = runner.read_file('src', 'index.js')
    runner.assert_in("'main'", content,
                     "Should use semantic main element")


@runner.test("Semantic HTML: uses header element")
def test_semantic_header():
    content = runner.read_file('src', 'index.js')
    runner.assert_in("'header'", content,
                     "Should use semantic header element")


@runner.test("Semantic HTML: uses footer element")
def test_semantic_footer():
    content = runner.read_file('src', 'index.js')
    runner.assert_in("'footer'", content,
                     "Should use semantic footer element")


@runner.test("Package.json has test script")
def test_package_test_script():
    content = runner.read_file('package.json')
    runner.assert_in('"test"', content,
                     "package.json should have test script")


@runner.test("Package.json project is properly described")
def test_package_description():
    content = runner.read_file('package.json')
    runner.assert_in('AgentPlatform', content,
                     "package.json should mention AgentPlatform")
    runner.assert_in('welcoming', content.lower() or 'platform' in content.lower(),
                     "package.json should describe the project")


if __name__ == '__main__':
    exit_code = runner.run_all()
    sys.exit(exit_code)
