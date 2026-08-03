import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserInfoForm from './UserInfoForm';

describe('UserInfoForm Component', () => {
  test('renders form title', () => {
    render(<UserInfoForm />);
    const title = screen.getByText('User Information Form');
    expect(title).toBeInTheDocument();
  });

  test('renders all required form fields', () => {
    render(<UserInfoForm />);

    // Personal Information fields
    expect(screen.getByLabelText(/First Name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Surname/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Father's Name/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mother's Name/)).toBeInTheDocument();

    // Contact Information fields
    expect(screen.getByLabelText(/Mobile Number/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Fax Number/)).toBeInTheDocument();

    // Professional Information fields
    expect(screen.getByLabelText(/Address/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Company Name/)).toBeInTheDocument();
  });

  test('renders action selection radio buttons with three options', () => {
    render(<UserInfoForm />);

    const shipRadio = screen.getByLabelText('Ship');
    const mergeRadio = screen.getByLabelText('Merge');
    const prRadio = screen.getByLabelText('Pull Request (PR)');

    expect(shipRadio).toBeInTheDocument();
    expect(mergeRadio).toBeInTheDocument();
    expect(prRadio).toBeInTheDocument();

    expect(shipRadio).toHaveAttribute('type', 'radio');
    expect(mergeRadio).toHaveAttribute('type', 'radio');
    expect(prRadio).toHaveAttribute('type', 'radio');
  });

  test('renders submit button', () => {
    render(<UserInfoForm />);
    const submitButton = screen.getByRole('button', { name: /Submit Form/ });
    expect(submitButton).toBeInTheDocument();
  });

  test('updates form data on input change', async () => {
    render(<UserInfoForm />);

    const firstNameInput = screen.getByLabelText(/First Name/);
    await userEvent.type(firstNameInput, 'John');

    expect(firstNameInput).toHaveValue('John');
  });

  test('updates action selection on radio button change', async () => {
    render(<UserInfoForm />);

    const shipRadio = screen.getByLabelText('Ship');
    await userEvent.click(shipRadio);

    expect(shipRadio).toBeChecked();
  });

  test('only one action option can be selected at a time', async () => {
    render(<UserInfoForm />);

    const shipRadio = screen.getByLabelText('Ship');
    const mergeRadio = screen.getByLabelText('Merge');

    await userEvent.click(shipRadio);
    expect(shipRadio).toBeChecked();
    expect(mergeRadio).not.toBeChecked();

    await userEvent.click(mergeRadio);
    expect(mergeRadio).toBeChecked();
    expect(shipRadio).not.toBeChecked();
  });

  test('shows alert when submitting without selecting an action', async () => {
    render(<UserInfoForm />);

    const firstNameInput = screen.getByLabelText(/First Name/);
    await userEvent.type(firstNameInput, 'John');

    const submitButton = screen.getByRole('button', { name: /Submit Form/ });
    global.alert = jest.fn();

    await userEvent.click(submitButton);

    expect(global.alert).toHaveBeenCalledWith(
      'Please select an action (Ship, Merge, or PR)'
    );
  });

  test('displays success message when form is submitted with valid data', async () => {
    render(<UserInfoForm />);

    // Fill in required fields
    await userEvent.type(
      screen.getByLabelText(/First Name/),
      'John'
    );
    await userEvent.type(
      screen.getByLabelText(/Surname/),
      'Doe'
    );
    await userEvent.type(
      screen.getByLabelText(/Father's Name/),
      'Jane'
    );
    await userEvent.type(
      screen.getByLabelText(/Mother's Name/),
      'Smith'
    );
    await userEvent.type(
      screen.getByLabelText(/Mobile Number/),
      '1234567890'
    );
    await userEvent.type(
      screen.getByLabelText(/Email Address/),
      'john@example.com'
    );
    await userEvent.type(
      screen.getByLabelText(/Address/),
      '123 Main St'
    );
    await userEvent.type(
      screen.getByLabelText(/Company Name/),
      'Tech Corp'
    );

    // Select an action
    const mergeRadio = screen.getByLabelText('Merge');
    await userEvent.click(mergeRadio);

    // Submit form
    const submitButton = screen.getByRole('button', { name: /Submit Form/ });
    await userEvent.click(submitButton);

    // Check for success message
    await waitFor(() => {
      expect(screen.getByText(/Form submitted successfully/)).toBeInTheDocument();
      expect(screen.getByText(/Merge/)).toBeInTheDocument();
    });
  });

  test('resets form after successful submission', async () => {
    jest.useFakeTimers();

    render(<UserInfoForm />);

    const firstNameInput = screen.getByLabelText(/First Name/);
    const shipRadio = screen.getByLabelText('Ship');

    // Fill in fields
    await userEvent.type(firstNameInput, 'John');
    await userEvent.click(shipRadio);

    expect(firstNameInput).toHaveValue('John');
    expect(shipRadio).toBeChecked();

    // Submit form
    const submitButton = screen.getByRole('button', { name: /Submit Form/ });
    await userEvent.click(submitButton);

    // Fast-forward time
    jest.advanceTimersByTime(2000);

    // Check that form is reset
    await waitFor(() => {
      expect(firstNameInput).toHaveValue('');
      expect(shipRadio).not.toBeChecked();
    });

    jest.useRealTimers();
  });

  test('renders section titles for form organization', () => {
    render(<UserInfoForm />);

    expect(screen.getByText('Personal Information')).toBeInTheDocument();
    expect(screen.getByText('Contact Information')).toBeInTheDocument();
    expect(screen.getByText('Professional Information')).toBeInTheDocument();
    expect(screen.getByText(/Action Selection/)).toBeInTheDocument();
  });

  test('all required fields are marked with asterisk', () => {
    render(<UserInfoForm />);

    const requiredElements = screen.getAllByText('*');
    // Should have multiple required indicators
    expect(requiredElements.length).toBeGreaterThan(0);
  });

  test('fax number field is optional', () => {
    render(<UserInfoForm />);

    const faxInput = screen.getByLabelText(/Fax Number/);
    expect(faxInput).not.toHaveAttribute('required');
  });

  test('form labels are properly associated with inputs', () => {
    render(<UserInfoForm />);

    const firstNameInput = screen.getByLabelText(/First Name/);
    expect(firstNameInput).toHaveAttribute('id', 'firstName');
  });
});
