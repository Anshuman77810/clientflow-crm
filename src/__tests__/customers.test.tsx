import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CustomersPage } from '../pages/CRMOperational';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Customers Directory Page', () => {
  it('renders Customers Directory UI correctly', () => {
    render(
      <CRMProvider>
        <CustomersPage />
      </CRMProvider>
    );

    expect(screen.getByText('Customers Directory')).toBeInTheDocument();
    expect(screen.getByText('Onboard New Account')).toBeInTheDocument();
  });

  it('selects and switches filter tab headers', () => {
    render(
      <CRMProvider>
        <CustomersPage />
      </CRMProvider>
    );

    const highValueTab = screen.getByText('High Value');
    fireEvent.click(highValueTab);

    // Filter changes can be seen - tab selected
    expect(highValueTab).toHaveClass('bg-cyan-600');
  });

  it('opens onboard database form', () => {
    render(
      <CRMProvider>
        <CustomersPage />
      </CRMProvider>
    );

    const onboardBtn = screen.getByText('Onboard New Account');
    fireEvent.click(onboardBtn);

    expect(screen.getByText(/Deploy Loyalty Account/i)).toBeInTheDocument();
    expect(screen.getByText(/Plan contract/i)).toBeInTheDocument();
  });
});
