import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ReportsPage } from '../pages/CRMDashboard';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Corporate Reporting Page', () => {
  it('renders executive reporting UI correctly', () => {
    render(
      <CRMProvider>
        <ReportsPage />
      </CRMProvider>
    );

    expect(screen.getByText('Executive Corporate Reporting')).toBeInTheDocument();
    expect(screen.getByText('Available Reports')).toBeInTheDocument();
    expect(screen.getByText('Export Workspace CSV')).toBeInTheDocument();
  });

  it('contains the crucial ledger options', () => {
    render(
      <CRMProvider>
        <ReportsPage />
      </CRMProvider>
    );

    expect(screen.getByText('Pipeline Deals Ledger')).toBeInTheDocument();
    expect(screen.getByText('Team Productivity KPI')).toBeInTheDocument();
    expect(screen.getByText('Stripe Accounting Reconciliation')).toBeInTheDocument();
  });

  it('triggers compiling state when export is clicked', () => {
    render(
      <CRMProvider>
        <ReportsPage />
      </CRMProvider>
    );

    const exportBtn = screen.getByText('Export Workspace CSV');
    fireEvent.click(exportBtn);

    expect(screen.getByText('Compiling export...')).toBeInTheDocument();
  });
});
