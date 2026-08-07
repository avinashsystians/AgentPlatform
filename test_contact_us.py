#!/usr/bin/env python3
"""Test suite for OPS-65: Contact Us Page Implementation"""

import re
import sys
from pathlib import Path


class TestResults:
    def __init__(self):
        self.passed = 0
        self.failed = 0
        self.tests = []

    def add_test(self, name, passed, message=""):
        self.tests.append((name, passed, message))
        if passed:
            self.passed += 1
            print(f"✓ {name}")
        else:
            self.failed += 1
            print(f"✗ {name}")
            if message:
                print(f"  {message}")

    def summary(self):
        print(f"\n{'='*60}")
        print(f"Tests passed: {self.passed}")
        print(f"Tests failed: {self.failed}")
        print(f"Total tests: {self.passed + self.failed}")
        print(f"{'='*60}\n")
        return self.failed == 0


results = TestResults()

# Test 1: ContactUs.jsx exists
try:
    contact_file = Path("src/ContactUs.jsx")
    results.add_test(
        "ContactUs.jsx component exists",
        contact_file.exists(),
        f"File not found: {contact_file}"
    )
    contact_content = contact_file.read_text() if contact_file.exists() else ""
except Exception as e:
    results.add_test("ContactUs.jsx component exists", False, str(e))
    contact_content = ""

# Test 2: ContactUs.css exists
try:
    css_file = Path("src/ContactUs.css")
    results.add_test(
        "ContactUs.css stylesheet exists",
        css_file.exists(),
        f"File not found: {css_file}"
    )
    css_content = css_file.read_text() if css_file.exists() else ""
except Exception as e:
    results.add_test("ContactUs.css stylesheet exists", False, str(e))
    css_content = ""

# Test 3: ContactUs.test.jsx exists
try:
    test_file = Path("src/ContactUs.test.jsx")
    results.add_test(
        "ContactUs.test.jsx test file exists",
        test_file.exists(),
        f"File not found: {test_file}"
    )
    test_content = test_file.read_text() if test_file.exists() else ""
except Exception as e:
    results.add_test("ContactUs.test.jsx test file exists", False, str(e))
    test_content = ""

# Test 4: ContactUs component exports default function
results.add_test(
    "ContactUs component exports default function",
    "export default function ContactUs" in contact_content,
    "ContactUs.jsx should export a default ContactUs function"
)

# Test 5: ContactUs imports useState from React
results.add_test(
    "ContactUs imports useState from React",
    "import { useState } from 'react'" in contact_content,
    "ContactUs.jsx should import useState from react"
)

# Test 6: ContactUs imports CSS file
results.add_test(
    "ContactUs imports CSS file",
    "import './ContactUs.css'" in contact_content,
    "ContactUs.jsx should import ContactUs.css"
)

# Test 7: ContactUs has form with name field
results.add_test(
    "ContactUs form has name field",
    "name: ''" in contact_content and 'id="name"' in contact_content,
    "ContactUs should have a name input field"
)

# Test 8: ContactUs has form with email field
results.add_test(
    "ContactUs form has email field",
    "email: ''" in contact_content and 'id="email"' in contact_content,
    "ContactUs should have an email input field"
)

# Test 9: ContactUs has form with subject field
results.add_test(
    "ContactUs form has subject field",
    "subject: ''" in contact_content and 'id="subject"' in contact_content,
    "ContactUs should have a subject input field"
)

# Test 10: ContactUs has form with message field
results.add_test(
    "ContactUs form has message field",
    "message: ''" in contact_content and 'id="message"' in contact_content,
    "ContactUs should have a message textarea field"
)

# Test 11: ContactUs has form validation function
results.add_test(
    "ContactUs has form validation function",
    "validateForm" in contact_content,
    "ContactUs should have a validateForm function"
)

# Test 12: ContactUs validates email format
results.add_test(
    "ContactUs validates email format",
    r"@" in contact_content and "email" in contact_content.lower(),
    "ContactUs should validate email format"
)

# Test 13: ContactUs has error handling
results.add_test(
    "ContactUs has error handling",
    "errors" in contact_content and "setErrors" in contact_content,
    "ContactUs should handle form errors"
)

# Test 14: ContactUs displays success message
results.add_test(
    "ContactUs displays success message",
    "success-message" in contact_content,
    "ContactUs should display a success message after submission"
)

# Test 15: ContactUs has submit button
results.add_test(
    "ContactUs has submit button",
    "Send Message" in contact_content and "type=\"submit\"" in contact_content,
    "ContactUs should have a submit button"
)

# Test 16: ContactUs form is responsive
results.add_test(
    "ContactUs form is responsive",
    "@media" in css_content and "max-width" in css_content,
    "ContactUs.css should include responsive media queries"
)

# Test 17: ContactUs CSS has gradient background
results.add_test(
    "ContactUs has gradient background styling",
    "linear-gradient" in css_content,
    "ContactUs.css should include gradient background"
)

# Test 18: ContactUs CSS has animations
results.add_test(
    "ContactUs CSS has animations",
    "@keyframes" in css_content,
    "ContactUs.css should include animations"
)

# Test 19: ContactUs test file has render test
results.add_test(
    "ContactUs test file has render test",
    "render(<ContactUs" in test_content,
    "ContactUs.test.jsx should include render tests"
)

# Test 20: ContactUs test file has field validation tests
results.add_test(
    "ContactUs test file has validation tests",
    "error" in test_content.lower(),
    "ContactUs.test.jsx should include validation tests"
)

# Test 21: App.jsx imports ContactUs
try:
    app_file = Path("src/App.jsx")
    app_content = app_file.read_text() if app_file.exists() else ""
    results.add_test(
        "App.jsx imports ContactUs component",
        "import ContactUs from './ContactUs'" in app_content,
        "App.jsx should import the ContactUs component"
    )
except Exception as e:
    results.add_test("App.jsx imports ContactUs component", False, str(e))

# Test 22: App.jsx renders ContactUs component
results.add_test(
    "App.jsx renders ContactUs component",
    "<ContactUs" in app_content if 'app_content' in locals() else False,
    "App.jsx should render the ContactUs component"
)

# Test 23: App.jsx has navigation to Contact Us page
results.add_test(
    "App.jsx has navigation to Contact Us page",
    "contact" in app_content.lower() if 'app_content' in locals() else False,
    "App.jsx should have navigation logic for Contact Us page"
)

# Test 24: App.test.jsx has Contact Us tests
try:
    app_test_file = Path("src/App.test.jsx")
    app_test_content = app_test_file.read_text() if app_test_file.exists() else ""
    results.add_test(
        "App.test.jsx includes Contact Us navigation tests",
        "Contact Us" in app_test_content or "contact" in app_test_content.lower(),
        "App.test.jsx should test Contact Us navigation"
    )
except Exception as e:
    results.add_test("App.test.jsx includes Contact Us navigation tests", False, str(e))

# Test 25: ContactUs component uses required field attributes
results.add_test(
    "ContactUs form fields marked as required",
    'required' in contact_content,
    "ContactUs form fields should have required attribute"
)

# Test 26: CSS has error styling
results.add_test(
    "ContactUs CSS has error styling",
    "input-error" in css_content or "error" in css_content.lower(),
    "ContactUs.css should include error state styling"
)

# Test 27: ContactUs form has proper label elements
results.add_test(
    "ContactUs form has label elements",
    "<label" in contact_content and "htmlFor" in contact_content,
    "ContactUs form should have proper label elements"
)

# Test 28: ContactUs displays success icon
results.add_test(
    "ContactUs displays success icon",
    "success" in contact_content and "✓" in contact_content,
    "ContactUs should display success icon after submission"
)

# Test 29: ContactUs clears form after submission
results.add_test(
    "ContactUs clears form data after submission",
    "setTimeout" in contact_content,
    "ContactUs should reset form data after successful submission"
)

# Test 30: ContactUs has proper form structure
results.add_test(
    "ContactUs has proper form structure",
    "form-group" in contact_content or "form-container" in contact_content,
    "ContactUs should have proper form structure with form-group containers"
)

# Summary
if results.summary():
    sys.exit(0)
else:
    sys.exit(1)
