import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { DashboardPage } from '../pages/CRMDashboard';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Dashboard Page', () => {
  it('renders business intelligence title and metrics correctly', () => {
    render(
      <CRMProvider>
        <DashboardPage />
      </CRMProvider>
    );

    expect(screen.getByText('ClientFlow Business Intelligence')).toBeInTheDocument();
    expect(screen.getByText(/Active Pipeline Value/i)).toBeInTheDocument();
    expect(screen.getByText(/Weighted AI Score/i)).toBeInTheDocument();
    expect(screen.getByText(/Sales Pipeline Seats/i)).toBeInTheDocument();
    expect(screen.getByText(/Workspace Tasks/i)).toBeInTheDocument();
  });

  it('renders status indicators correctly', () => {
    render(
      <CRMProvider>
        <DashboardPage />
      </CRMProvider>
    );

    expect(screen.getByText('Workspace synchronized')).toBeInTheDocument();
  });
});
