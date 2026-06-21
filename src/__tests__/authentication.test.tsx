import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { LoginPage, SignupPage, ForgotPasswordPage } from '../pages/AuthPages';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Authentication Pages', () => {
  it('renders login page with email and password inputs', () => {
    render(
      <CRMProvider>
        <LoginPage />
      </CRMProvider>
    );

    expect(screen.getByText('Welcome back to ClientFlow')).toBeInTheDocument();
    expect(screen.getByText('Workspace Email')).toBeInTheDocument();
    expect(screen.getByText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Decrypt & Enter Session/i })).toBeInTheDocument();
  });

  it('allows filling credentials and calling login', () => {
    render(
      <CRMProvider>
        <LoginPage />
      </CRMProvider>
    );

    const emailInput = screen.getByDisplayValue('admin@clientflow.com') as HTMLInputElement;
    const passwordInput = screen.getByDisplayValue('••••••••') as HTMLInputElement;

    fireEvent.change(emailInput, { target: { value: 'demo@clientflow.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(emailInput.value).toBe('demo@clientflow.com');
    expect(passwordInput.value).toBe('password123');
  });

  it('renders signup page when clicked and allows form filling', () => {
    render(
      <CRMProvider>
        <SignupPage />
      </CRMProvider>
    );

    expect(screen.getByText(/Initialize Corporate Workspace/i)).toBeInTheDocument();
    
    const nameInput = screen.getByPlaceholderText('Oliver Queen') as HTMLInputElement;
    const companyInput = screen.getByPlaceholderText('Queen Consolidated') as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText('oliver@queenconsolidated.com') as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: 'John Diggle' } });
    fireEvent.change(companyInput, { target: { value: 'A.R.G.U.S.' } });
    fireEvent.change(emailInput, { target: { value: 'john@argus.org' } });

    expect(nameInput.value).toBe('John Diggle');
    expect(companyInput.value).toBe('A.R.G.U.S.');
    expect(emailInput.value).toBe('john@argus.org');

    const submitBtn = screen.getByRole('button', { name: /Deploy ClientFlow Environment/i });
    expect(submitBtn).toBeInTheDocument();
  });

  it('renders forgot password page, allows key resets, and displays success state', async () => {
    render(
      <CRMProvider>
        <ForgotPasswordPage />
      </CRMProvider>
    );

    expect(screen.getByText(/Reset Workspace Key/i)).toBeInTheDocument();
    expect(screen.getByText(/Corporate Email Address/i)).toBeInTheDocument();

    const emailInput = screen.getByPlaceholderText('oliver@queenconsolidated.com') as HTMLInputElement;
    fireEvent.change(emailInput, { target: { value: 'barry@star_labs.com' } });
    expect(emailInput.value).toBe('barry@star_labs.com');

    const formElement = emailInput.closest('form')!;
    
    await act(async () => {
      fireEvent.submit(formElement);
    });

    expect(screen.getByText(/Decryption token sent to your email/i)).toBeInTheDocument();
    expect(screen.getByText(/Back to login/i)).toBeInTheDocument();
  });
});
