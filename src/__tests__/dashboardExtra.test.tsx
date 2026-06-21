import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { AnalyticsPage, APIDocsPage, UserProfilePage, SettingsPage } from '../pages/CRMDashboard';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Extra Dashboard Panels', () => {
  it('renders AnalyticsPage and display circular metric widgets', () => {
    render(
      <CRMProvider>
        <AnalyticsPage />
      </CRMProvider>
    );

    expect(screen.getByText('Sales & Conversion Analytics')).toBeInTheDocument();
    expect(screen.getByText('Corporate Health Rank')).toBeInTheDocument();
    expect(screen.getByText('Rep Pipeline Velocity')).toBeInTheDocument();
  });

  it('renders APIDocsPage, enables Bearer Token regeneration', async () => {
    vi.useFakeTimers();
    render(
      <CRMProvider>
        <APIDocsPage />
      </CRMProvider>
    );

    expect(screen.getByText('API Developer Workspace Sandbox')).toBeInTheDocument();
    
    const regenerateBtn = screen.getByRole('button', { name: /Re-Generate API Token/i });
    expect(regenerateBtn).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(regenerateBtn);
    });

    expect(screen.getByText(/Securing key deployment.../i)).toBeInTheDocument();

    // Fast-forward timer to resolve token generation simulation
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });

    expect(screen.queryByText(/Securing key deployment.../i)).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it('renders UserProfilePage and submits profile update preferences form', async () => {
    vi.useFakeTimers();
    render(
      <CRMProvider>
        <UserProfilePage />
      </CRMProvider>
    );

    expect(screen.getByText('Representative Profile Details')).toBeInTheDocument();

    const nameInput = screen.getByDisplayValue('Jane Foster') as HTMLInputElement;
    const emailInput = screen.getByDisplayValue('jane.foster@clientflow.com') as HTMLInputElement;

    fireEvent.change(nameInput, { target: { value: 'Bruce Wayne' } });
    fireEvent.change(emailInput, { target: { value: 'bruce@waynecorp.com' } });

    expect(nameInput.value).toBe('Bruce Wayne');
    expect(emailInput.value).toBe('bruce@waynecorp.com');

    const formElement = nameInput.closest('form')!;
    await act(async () => {
      fireEvent.submit(formElement);
    });

    expect(screen.getByText(/Saving preferences.../i)).toBeInTheDocument();

    await act(async () => {
      vi.advanceTimersByTime(2100);
    });

    expect(screen.queryByText(/Saving preferences.../i)).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it('renders SettingsPage, toggles preferences and modifies team role assignments', async () => {
    render(
      <CRMProvider>
        <SettingsPage />
      </CRMProvider>
    );

    expect(screen.getByText('System Settings Console')).toBeInTheDocument();

    // Toggle theme configuration
    const toggleThemeBtn = screen.getByText(/Switch to/i);
    expect(toggleThemeBtn).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(toggleThemeBtn);
    });

    // Toggle offline synchronization switches (matches either sync enabled or paused status)
    const offlineBtn = screen.getByRole('button', { name: /Sync (Enabled|Paused)/i });
    expect(offlineBtn).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(offlineBtn);
    });

    // Swap security permission levels
    const roleBtn = screen.getByText('manager');
    expect(roleBtn).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(roleBtn);
    });
  });
});
