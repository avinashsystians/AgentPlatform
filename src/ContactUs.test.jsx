import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import ContactUs from './ContactUs';

describe('Contact Us Component', () => {
  test('renders the contact form', () => {
    render(<ContactUs />);
    const form = screen.getByRole('form', { hidden: true });
    expect(form).toBeInTheDocument();
  });

  test('displays the contact us title', () => {
    render(<ContactUs />);
    const title = screen.getByText('Contact Us');
    expect(title).toBeInTheDocument();
    expect(title.tagName).toBe('H2');
  });

  test('displays the contact subtitle', () => {
    render(<ContactUs />);
    const subtitle = screen.getByText(
      /Have a question or feedback\? We'd love to hear from you/i
    );
    expect(subtitle).toBeInTheDocument();
  });

  test('renders all required form fields', () => {
    render(<ContactUs />);
    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Subject/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Message/i)).toBeInTheDocument();
  });

  test('renders submit button', () => {
    render(<ContactUs />);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });
    expect(submitButton).toBeInTheDocument();
  });

  test('updates form fields when user types', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const subjectInput = screen.getByLabelText(/Subject/i);
    const messageInput = screen.getByLabelText(/Message/i);

    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'This is a test message');

    expect(nameInput).toHaveValue('John Doe');
    expect(emailInput).toHaveValue('john@example.com');
    expect(subjectInput).toHaveValue('Test Subject');
    expect(messageInput).toHaveValue('This is a test message');
  });

  test('displays error for empty name field', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const emailInput = screen.getByLabelText(/Email/i);
    const subjectInput = screen.getByLabelText(/Subject/i);
    const messageInput = screen.getByLabelText(/Message/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(emailInput, 'john@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });
  });

  test('displays error for empty email field', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const nameInput = screen.getByLabelText(/Name/i);
    const subjectInput = screen.getByLabelText(/Subject/i);
    const messageInput = screen.getByLabelText(/Message/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(nameInput, 'John Doe');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
  });

  test('displays error for invalid email format', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const subjectInput = screen.getByLabelText(/Subject/i);
    const messageInput = screen.getByLabelText(/Message/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'invalid-email');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'Test message');
    await user.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText('Please enter a valid email address')
      ).toBeInTheDocument();
    });
  });

  test('displays error for empty subject field', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const messageInput = screen.getByLabelText(/Message/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(messageInput, 'Test message');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Subject is required')).toBeInTheDocument();
    });
  });

  test('displays error for empty message field', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const subjectInput = screen.getByLabelText(/Subject/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Message is required')).toBeInTheDocument();
    });
  });

  test('submits form successfully with valid data', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const subjectInput = screen.getByLabelText(/Subject/i);
    const messageInput = screen.getByLabelText(/Message/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(nameInput, 'John Doe');
    await user.type(emailInput, 'john@example.com');
    await user.type(subjectInput, 'Test Subject');
    await user.type(messageInput, 'This is a test message');
    await user.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(
          /Thank you for reaching out! We've received your message/i
        )
      ).toBeInTheDocument();
    });
  });

  test('displays success message after form submission', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const nameInput = screen.getByLabelText(/Name/i);
    const emailInput = screen.getByLabelText(/Email/i);
    const subjectInput = screen.getByLabelText(/Subject/i);
    const messageInput = screen.getByLabelText(/Message/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    await user.type(nameInput, 'Jane Smith');
    await user.type(emailInput, 'jane@example.com');
    await user.type(subjectInput, 'Feedback');
    await user.type(messageInput, 'Great platform!');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Thank you for reaching out/i)).toBeInTheDocument();
    });

    // Check that the form is not visible
    expect(nameInput).not.toBeVisible();
  });

  test('clears errors when user starts typing', async () => {
    const user = userEvent.setup();
    render(<ContactUs />);

    const emailInput = screen.getByLabelText(/Email/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    // Try to submit with empty email
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });

    // Type in the email field
    await user.type(emailInput, 'test@example.com');

    // Error should be cleared
    expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
  });

  test('form fields have required attributes', () => {
    render(<ContactUs />);

    expect(screen.getByLabelText(/Name/i)).toHaveAttribute('required');
    expect(screen.getByLabelText(/Email/i)).toHaveAttribute('required');
    expect(screen.getByLabelText(/Subject/i)).toHaveAttribute('required');
    expect(screen.getByLabelText(/Message/i)).toHaveAttribute('required');
  });

  test('input fields have correct types', () => {
    render(<ContactUs />);

    expect(screen.getByLabelText(/Name/i)).toHaveAttribute('type', 'text');
    expect(screen.getByLabelText(/Email/i)).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText(/Subject/i)).toHaveAttribute('type', 'text');
    expect(screen.getByLabelText(/Message/i).tagName).toBe('TEXTAREA');
  });

  test('inputs have correct placeholder text', () => {
    render(<ContactUs />);

    expect(screen.getByLabelText(/Name/i)).toHaveAttribute(
      'placeholder',
      'Enter your full name'
    );
    expect(screen.getByLabelText(/Email/i)).toHaveAttribute(
      'placeholder',
      'Enter your email address'
    );
    expect(screen.getByLabelText(/Subject/i)).toHaveAttribute(
      'placeholder',
      'Enter the subject of your inquiry'
    );
    expect(screen.getByLabelText(/Message/i)).toHaveAttribute(
      'placeholder',
      'Enter your message'
    );
  });
});
