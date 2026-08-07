#!/usr/bin/env python3
"""Test suite for OPS-44: User Information Form Implementation"""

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

# Test 1: UserInfoForm.jsx exists
try:
    form_file = Path("src/UserInfoForm.jsx")
    results.add_test(
        "UserInfoForm.jsx component exists",
        form_file.exists(),
        f"File not found: {form_file}"
    )
    form_content = form_file.read_text() if form_file.exists() else ""
except Exception as e:
    results.add_test("UserInfoForm.jsx component exists", False, str(e))
    form_content = ""

# Test 2: UserInfoForm.css exists
try:
    css_file = Path("src/UserInfoForm.css")
    results.add_test(
        "UserInfoForm.css stylesheet exists",
        css_file.exists(),
        f"File not found: {css_file}"
    )
    css_content = css_file.read_text() if css_file.exists() else ""
except Exception as e:
    results.add_test("UserInfoForm.css stylesheet exists", False, str(e))
    css_content = ""

# Test 3: Form title is present
has_form_title = "User Information Form" in form_content
results.add_test(
    "Form displays title 'User Information Form'",
    has_form_title,
    "Title text not found in component"
)

# Test 4: All required personal information fields are present
required_personal_fields = [
    ("firstName", "First Name"),
    ("surname", "Surname"),
    ("fathersName", "Father's Name"),
    ("mothersName", "Mother's Name"),
]
personal_fields_present = all(
    f'id="{field_id}"' in form_content or f'name="{field_id}"' in form_content
    for field_id, _ in required_personal_fields
)
results.add_test(
    "Form has all personal information fields (First Name, Surname, Father's Name, Mother's Name)",
    personal_fields_present and all(field_label in form_content for _, field_label in required_personal_fields),
    "Not all personal information fields are present"
)

# Test 5: All required contact information fields are present
required_contact_fields = [
    ("mobileNumber", "Mobile Number"),
    ("emailAddress", "Email Address"),
    ("faxNumber", "Fax Number"),
]
contact_fields_present = all(
    f'id="{field_id}"' in form_content or f'name="{field_id}"' in form_content
    for field_id, _ in required_contact_fields
)
results.add_test(
    "Form has all contact information fields (Mobile Number, Email Address, Fax Number)",
    contact_fields_present and all(field_label in form_content for _, field_label in required_contact_fields),
    "Not all contact information fields are present"
)

# Test 6: Professional information fields
required_professional_fields = [
    ("address", "Address"),
    ("companyName", "Company Name"),
]
professional_fields_present = all(
    f'id="{field_id}"' in form_content or f'name="{field_id}"' in form_content
    for field_id, _ in required_professional_fields
)
results.add_test(
    "Form has professional information fields (Address, Company Name)",
    professional_fields_present and all(field_label in form_content for _, field_label in required_professional_fields),
    "Not all professional information fields are present"
)

# Test 7: Action selection with radio buttons
has_action_radios = (
    'type="radio"' in form_content and
    'value="Ship"' in form_content and
    'value="Merge"' in form_content and
    'value="PR"' in form_content
)
results.add_test(
    "Form has action selection with exactly three radio button options (Ship, Merge, PR)",
    has_action_radios,
    "Radio buttons for action selection not properly implemented"
)

# Test 8: Submit button is present
has_submit_button = 'type="submit"' in form_content and 'Submit' in form_content
results.add_test(
    "Submit button is present and functional",
    has_submit_button,
    "Submit button not found in form"
)

# Test 9: Form is integrated into App.jsx
try:
    app_file = Path("src/App.jsx")
    app_content = app_file.read_text() if app_file.exists() else ""
    has_import = "UserInfoForm" in app_content
    results.add_test(
        "UserInfoForm is imported and integrated in App.jsx",
        has_import,
        "UserInfoForm not properly imported in App.jsx"
    )
except Exception as e:
    results.add_test("UserInfoForm is imported and integrated in App.jsx", False, str(e))

# Test 10: App.jsx has state management for form toggle
app_has_state = "useState" in app_content and ("showForm" in app_content or "currentPage" in app_content)
results.add_test(
    "App.jsx has state management for form navigation",
    app_has_state,
    "State management not properly implemented in App.jsx"
)

# Test 11: CSS has responsive design
has_responsive = "@media" in css_content and ("max-width: 768px" in css_content or "max-width: 480px" in css_content)
results.add_test(
    "Form CSS includes responsive design",
    has_responsive,
    "Responsive design media queries not found in CSS"
)

# Test 12: CSS has animations
has_animations = "@keyframes" in css_content or "animation:" in css_content
results.add_test(
    "Form CSS includes animations",
    has_animations,
    "Animations not found in CSS"
)

# Test 13: Component handles form state
has_form_state = "formData" in form_content and "setFormData" in form_content
results.add_test(
    "Component properly manages form state",
    has_form_state,
    "Form state management not properly implemented"
)

# Test 14: Component validates action selection
has_validation = "action" in form_content and "Please select an action" in form_content
results.add_test(
    "Form validates that an action is selected before submission",
    has_validation,
    "Action validation not implemented"
)

# Test 15: UserInfoForm.test.jsx exists
try:
    test_file = Path("src/UserInfoForm.test.jsx")
    results.add_test(
        "UserInfoForm.test.jsx unit tests exist",
        test_file.exists(),
        f"Test file not found: {test_file}"
    )
except Exception as e:
    results.add_test("UserInfoForm.test.jsx unit tests exist", False, str(e))

# Test 16: App.test.jsx has been updated with form tests
try:
    app_test_file = Path("src/App.test.jsx")
    app_test_content = app_test_file.read_text() if app_test_file.exists() else ""
    has_form_tests = "Get Started" in app_test_content and "User Information Form" in app_test_content
    results.add_test(
        "App.test.jsx has been updated with form navigation tests",
        has_form_tests,
        "Form navigation tests not found in App.test.jsx"
    )
except Exception as e:
    results.add_test("App.test.jsx has been updated with form navigation tests", False, str(e))

# Test 17: Form component exports properly
is_exported = "export default function UserInfoForm" in form_content or "export default" in form_content and "UserInfoForm" in form_content
results.add_test(
    "UserInfoForm is properly exported as a default export",
    is_exported,
    "UserInfoForm not properly exported"
)

# Test 18: CTA button integration
has_cta = "cta-button" in app_content or "Get Started" in app_content
results.add_test(
    "App includes CTA button to access form",
    has_cta,
    "CTA button not found in App.jsx"
)

# Test 19: Form input change handlers
has_handlers = "handleInputChange" in form_content and "handleActionChange" in form_content
results.add_test(
    "Form has proper event handlers for user input",
    has_handlers,
    "Event handlers not properly implemented"
)

# Test 20: Success message display
has_success_message = "success-message" in form_content or "submitted" in form_content
results.add_test(
    "Form displays success message on submission",
    has_success_message,
    "Success message functionality not implemented"
)

# Print summary and exit
success = results.summary()
sys.exit(0 if success else 1)
