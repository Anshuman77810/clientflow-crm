import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BillingPage } from '../pages/CRMDashboard';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Billing and Pricing Page', () => {
  it('renders billing information correctly', () => {
    render(
      <CRMProvider>
        <BillingPage />
      </CRMProvider>
    );

    expect(screen.getByText('Subscription Workspace Billing')).toBeInTheDocument();
    expect(screen.getByText('Scale Premium Enterprise')).toBeInTheDocument();
    expect(screen.getByText('Invoicing history')).toBeInTheDocument();
  });

  it('contains seats volume and invoice history details', () => {
    render(
      <CRMProvider>
        <BillingPage />
      </CRMProvider>
    );

    expect(screen.getByText('Representative Seats Volume')).toBeInTheDocument();
    expect(screen.getByText('INV-2026-004')).toBeInTheDocument();
  });

  it('simulates plan upgrading on click of upgrade button', () => {
    render(
      <CRMProvider>
        <BillingPage />
      </CRMProvider>
    );

    const upgradeBtn = screen.getByText('Upgrade Core Plan Seats');
    fireEvent.click(upgradeBtn);

    expect(screen.getByText('Upgrading Stripe configuration...')).toBeInTheDocument();
  });
});
