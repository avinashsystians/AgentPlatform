// Simple test runner for the landing page
const fs = require('fs');
const path = require('path');

// JSDOM-like test utilities
class MockDOM {
  constructor() {
    this.elements = new Map();
    this.elementCount = 0;
  }

  createElement(tag) {
    const element = {
      id: ++this.elementCount,
      tagName: tag.toUpperCase(),
      className: '',
      textContent: '',
      children: [],
      attributes: {},
      classList: {
        add: function(className) {
          this.className = className;
        }
      }
    };
    return element;
  }

  getElementById(id) {
    return { appendChild: () => {} };
  }
}

// Test suite
const tests = [];
let passedTests = 0;
let failedTests = 0;

function test(description, testFn) {
  tests.push({ description, testFn });
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(`Assertion failed: ${message}`);
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message}\nExpected: ${expected}\nActual: ${actual}`);
  }
}

// Test cases
test('Landing page HTML file exists', () => {
  const htmlPath = path.join(__dirname, '..', 'public', 'index.html');
  assert(fs.existsSync(htmlPath), 'index.html should exist');
});

test('CSS file exists', () => {
  const cssPath = path.join(__dirname, 'App.css');
  assert(fs.existsSync(cssPath), 'App.css should exist');
});

test('JavaScript file exists', () => {
  const jsPath = path.join(__dirname, 'index.js');
  assert(fs.existsSync(jsPath), 'index.js should exist');
});

test('HTML contains required meta viewport tag', () => {
  const htmlPath = path.join(__dirname, '..', 'public', 'index.html');
  const content = fs.readFileSync(htmlPath, 'utf8');
  assert(
    content.includes('viewport'),
    'HTML should have viewport meta tag for responsiveness'
  );
});

test('HTML contains root div', () => {
  const htmlPath = path.join(__dirname, '..', 'public', 'index.html');
  const content = fs.readFileSync(htmlPath, 'utf8');
  assert(
    content.includes('id="root"'),
    'HTML should have root div element'
  );
});

test('HTML has proper doctype and language', () => {
  const htmlPath = path.join(__dirname, '..', 'public', 'index.html');
  const content = fs.readFileSync(htmlPath, 'utf8');
  assert(content.includes('<!DOCTYPE html>'), 'Should have HTML5 doctype');
  assert(content.includes('lang="en"'), 'Should have language attribute');
});

test('CSS includes gradient background', () => {
  const cssPath = path.join(__dirname, 'App.css');
  const content = fs.readFileSync(cssPath, 'utf8');
  assert(
    content.includes('linear-gradient'),
    'CSS should include gradient background'
  );
});

test('CSS includes responsive breakpoints', () => {
  const cssPath = path.join(__dirname, 'App.css');
  const content = fs.readFileSync(cssPath, 'utf8');
  assert(
    content.includes('@media'),
    'CSS should include media queries for responsiveness'
  );
});

test('CSS has mobile breakpoint at 768px', () => {
  const cssPath = path.join(__dirname, 'App.css');
  const content = fs.readFileSync(cssPath, 'utf8');
  assert(
    content.includes('max-width: 768px'),
    'CSS should include tablet breakpoint'
  );
});

test('CSS has mobile breakpoint at 480px', () => {
  const cssPath = path.join(__dirname, 'App.css');
  const content = fs.readFileSync(cssPath, 'utf8');
  assert(
    content.includes('max-width: 480px'),
    'CSS should include mobile breakpoint'
  );
});

test('JavaScript initializes app on DOM ready', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('DOMContentLoaded'),
    'JavaScript should handle DOMContentLoaded'
  );
  assert(
    content.includes('initApp'),
    'JavaScript should have initApp function'
  );
});

test('JavaScript creates main app container', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('app-container'),
    'JavaScript should create app-container element'
  );
});

test('JavaScript creates header with title', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('AgentPlatform'),
    'JavaScript should include AgentPlatform title'
  );
  assert(
    content.includes('app-header'),
    'JavaScript should create app-header element'
  );
});

test('JavaScript creates welcome section', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('landing-section'),
    'JavaScript should create landing-section element'
  );
  assert(
    content.includes('Welcome to AgentPlatform'),
    'JavaScript should display welcome heading'
  );
});

test('JavaScript creates main content area', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('app-main'),
    'JavaScript should create app-main element'
  );
});

test('JavaScript creates footer', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('app-footer'),
    'JavaScript should create app-footer element'
  );
  assert(
    content.includes('© 2024 AgentPlatform'),
    'JavaScript should include copyright notice'
  );
});

test('Welcome message is present in JavaScript', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('Your gateway to a world of intelligent agents'),
    'JavaScript should include welcome message'
  );
});

test('Platform description is present in JavaScript', () => {
  const jsPath = path.join(__dirname, 'index.js');
  const content = fs.readFileSync(jsPath, 'utf8');
  assert(
    content.includes('AgentPlatform is a modern, welcoming environment'),
    'JavaScript should include platform description'
  );
});

test('CSS includes animations', () => {
  const cssPath = path.join(__dirname, 'App.css');
  const content = fs.readFileSync(cssPath, 'utf8');
  assert(
    content.includes('@keyframes fadeIn'),
    'CSS should include fadeIn animation'
  );
  assert(
    content.includes('animation:'),
    'CSS should apply animation to elements'
  );
});

test('Package.json has test script', () => {
  const pkgPath = path.join(__dirname, '..', 'package.json');
  const content = fs.readFileSync(pkgPath, 'utf8');
  const pkg = JSON.parse(content);
  assert(
    pkg.scripts && pkg.scripts.test,
    'package.json should have test script'
  );
});

// Run tests
console.log('Running Landing Page Tests...\n');

tests.forEach(({ description, testFn }) => {
  try {
    testFn();
    console.log(`✓ ${description}`);
    passedTests++;
  } catch (error) {
    console.log(`✗ ${description}`);
    console.log(`  ${error.message}`);
    failedTests++;
  }
});

// Summary
console.log(`\n${'='.repeat(50)}`);
console.log(`Tests passed: ${passedTests}`);
console.log(`Tests failed: ${failedTests}`);
console.log(`Total tests: ${tests.length}`);
console.log(`${'='.repeat(50)}\n`);

// Exit with appropriate code
process.exit(failedTests > 0 ? 1 : 0);
