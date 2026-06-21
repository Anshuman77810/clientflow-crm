import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LeadsPage } from '../pages/CRMOperational';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Leads Page', () => {
  it('renders Leads Database Workspace UI', () => {
    render(
      <CRMProvider>
        <LeadsPage />
      </CRMProvider>
    );

    expect(screen.getByText('Leads Database Workspace')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Filter by name, company/i)).toBeInTheDocument();
    expect(screen.getByText('Capture New Prospect')).toBeInTheDocument();
  });

  it('filters list based on search keywords', () => {
    render(
      <CRMProvider>
        <LeadsPage />
      </CRMProvider>
    );

    const searchInput = screen.getByPlaceholderText(/Filter by name, company/i);
    fireEvent.change(searchInput, { target: { value: 'Non-existent Search Term' } });

    // Check that some rows might be missing
    const tableBody = screen.queryByText(/Won/i);
    // Since we filtered with non-existent term, default ones shouldn't appear
    expect(tableBody).toBeNull();
  });

  it('can open capture prospect modal', () => {
    render(
      <CRMProvider>
        <LeadsPage />
      </CRMProvider>
    );

    const openButton = screen.getByText('Capture New Prospect');
    fireEvent.click(openButton);

    expect(screen.getByText(/Capture Incoming Prospect/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Contract value/i).length).toBeGreaterThanOrEqual(1);
  });
});
